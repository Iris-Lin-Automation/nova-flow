import type { Customer, FaqItem, Product, ProductDoc, SourceCite } from './types'

export interface RetrieveCorpus {
  products: Product[]
  docs: ProductDoc[]
  faqs: FaqItem[]
  customer?: Customer
}

export interface RetrieveHit {
  source: SourceCite
  score: number
}

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .split(/[^a-z0-9\u4e00-\u9fff.+-]+/i)
    .filter((t) => t.length > 1)
}

function overlapScore(queryTokens: string[], docText: string): number {
  const docTokens = new Set(tokenize(docText))
  if (!queryTokens.length) return 0
  let hit = 0
  for (const t of queryTokens) {
    if (docTokens.has(t)) hit += 1
    else if ([...docTokens].some((d) => d.includes(t) || t.includes(d))) hit += 0.5
  }
  return hit / queryTokens.length
}

/** Local keyword RAG over product cards, uploaded docs, FAQ, customer memory */
export function retrieveLocal(
  query: string,
  corpus: RetrieveCorpus,
  topK = 6,
): RetrieveHit[] {
  const qTokens = tokenize(query)
  const hits: RetrieveHit[] = []

  if (corpus.customer) {
    const c = corpus.customer
    const text = `${c.company} ${c.contact} ${c.notes} ${c.tags.join(' ')} ${c.quotes
      .map((q) => `${q.productSku} ${q.unitPriceUsd}`)
      .join(' ')}`
    const score = Math.max(0.35, overlapScore(qTokens, text))
    hits.push({
      score,
      source: {
        kind: '客户档案',
        label: `${c.company} · ${c.contact}`,
        detail: c.notes,
        score,
      },
    })
    for (const q of c.quotes.slice(0, 2)) {
      hits.push({
        score: score + 0.1,
        source: {
          kind: '历史报价',
          label: `${q.date} · USD ${q.unitPriceUsd} / ${q.qty}`,
          detail: `${q.incoterm} · ${q.result}`,
          score: score + 0.1,
        },
      })
    }
  }

  for (const p of corpus.products) {
    const text = `${p.sku} ${p.nameZh} ${p.nameEn} ${p.keySpecs.join(' ')} ${p.certs.join(
      ' ',
    )} ${p.publicPriceHint} MOQ ${p.moq}`
    const score = overlapScore(qTokens, text)
    if (score <= 0) continue
    hits.push({
      score,
      source: {
        kind: '产品资料',
        label: `${p.sku} · ${p.nameEn}`,
        detail: `${p.keySpecs.slice(0, 2).join('；')} · 交期约 ${p.leadTimeDays} 天 · ${p.certs.join('/')}`,
        score,
      },
    })
  }

  for (const d of corpus.docs) {
    const text = `${d.name} ${d.type} ${d.note} ${d.content ?? ''}`
    const score = overlapScore(qTokens, text)
    if (score <= 0 && !query.toLowerCase().includes(d.name.toLowerCase().slice(0, 6))) continue
    hits.push({
      score: Math.max(score, 0.15),
      source: {
        kind: '知识库',
        label: d.name,
        detail: d.content?.slice(0, 180) || d.note,
        docId: d.id,
        score: Math.max(score, 0.15),
      },
    })
  }

  for (const f of corpus.faqs) {
    const text = `${f.q} ${f.aZh} ${f.aEn} ${f.tags.join(' ')}`
    const score = overlapScore(qTokens, text)
    if (score <= 0) continue
    hits.push({
      score,
      source: {
        kind: 'FAQ',
        label: f.q,
        detail: f.aEn || f.aZh,
        score,
      },
    })
  }

  hits.sort((a, b) => b.score - a.score)
  const dedup = new Map<string, RetrieveHit>()
  for (const h of hits) {
    const key = `${h.source.kind}:${h.source.label}`
    if (!dedup.has(key)) dedup.set(key, h)
  }
  return [...dedup.values()].slice(0, topK)
}

function readEnv(name: string): string | undefined {
  try {
    const viteVal = (import.meta as ImportMeta & { env?: Record<string, string> }).env?.[
      name
    ]
    if (viteVal) return viteVal
  } catch {
    /* node */
  }
  const g = globalThis as typeof globalThis & {
    process?: { env?: Record<string, string | undefined> }
  }
  const env = g.process?.env
  if (env) {
    return env[name] || env[name.replace(/^VITE_/, '')]
  }
  return undefined
}

/** Optional Dify dataset retrieve — falls back silently if not configured */
export async function retrieveDify(
  query: string,
): Promise<RetrieveHit[] | null> {
  const base = readEnv('VITE_DIFY_API_BASE') || readEnv('DIFY_API_BASE')
  const key = readEnv('VITE_DIFY_API_KEY') || readEnv('DIFY_API_KEY')
  const datasetId = readEnv('VITE_DIFY_DATASET_ID') || readEnv('DIFY_DATASET_ID')
  if (!base || !key || !datasetId) return null

  try {
    const res = await fetch(`${base.replace(/\/$/, '')}/datasets/${datasetId}/retrieve`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${key}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        query,
        retrieval_model: {
          search_method: 'hybrid_search',
          reranking_enable: false,
          top_k: 4,
          score_threshold_enabled: false,
        },
      }),
    })
    if (!res.ok) return null
    const data = (await res.json()) as {
      records?: Array<{ segment?: { content?: string; document?: { name?: string } }; score?: number }>
    }
    return (data.records ?? []).map((r) => ({
      score: r.score ?? 0.5,
      source: {
        kind: '知识库' as const,
        label: r.segment?.document?.name || 'Dify 知识库',
        detail: (r.segment?.content || '').slice(0, 240),
        score: r.score,
      },
    }))
  } catch {
    return null
  }
}

export async function retrieveAll(
  query: string,
  corpus: RetrieveCorpus,
): Promise<{ hits: RetrieveHit[]; provider: 'dify+local' | 'local' }> {
  const local = retrieveLocal(query, corpus)
  const dify = await retrieveDify(query)
  if (!dify?.length) return { hits: local, provider: 'local' }
  const merged = [...dify, ...local]
  merged.sort((a, b) => b.score - a.score)
  const dedup = new Map<string, RetrieveHit>()
  for (const h of merged) {
    const key = `${h.source.kind}:${h.source.label}:${h.source.detail.slice(0, 40)}`
    if (!dedup.has(key)) dedup.set(key, h)
  }
  return { hits: [...dedup.values()].slice(0, 8), provider: 'dify+local' }
}
