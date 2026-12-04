/**
 * Payathon smoke checks against live novaflow-desk (no real sandbox buyer payment).
 */
const BASE = process.env.PAYATHON_BASE || 'https://novaflow-desk.vercel.app'

async function req(path, init) {
  const res = await fetch(`${BASE}${path}`, init)
  const text = await res.text()
  let json
  try {
    json = JSON.parse(text)
  } catch {
    json = { raw: text.slice(0, 200) }
  }
  return { status: res.status, json }
}

const rows = []

function record(step, expected, actual, pass, note = '') {
  rows.push({ step, expected, actual, pass, note })
  console.log(`${pass ? 'PASS' : 'FAIL'} | ${step} | ${actual}${note ? ' | ' + note : ''}`)
}

const state = await req('/api/workbench/state')
const inquiries = state.json.inquiries || []
const withDraft = inquiries.filter((i) => i.draft).length
const followUps = state.json.followUps || []
record(
  '工作台 state 可读',
  'ok=true 且有询盘',
  `ok=${state.json.ok} inquiries=${inquiries.length}`,
  state.status === 200 && state.json.ok && inquiries.length >= 4,
)
record(
  '预置草稿齐全',
  '至少 3 条带 draft',
  `withDraft=${withDraft}`,
  withDraft >= 3,
)
record(
  '预置跟进可看',
  'followUps >= 3',
  `followUps=${followUps.length}`,
  followUps.length >= 3,
)

const ent = await req('/api/pay/entitlement')
record(
  '普通 entitlement',
  'sandbox 且 reportCredits 数字',
  `mode=${ent.json.mode} credits=${ent.json.reportCredits}`,
  ent.json.ok && ent.json.mode === 'sandbox' && typeof ent.json.reportCredits === 'number',
)

const demo = await req('/api/pay/entitlement?demo=payathon')
record(
  'Demo entitlement 不发额度',
  'mode=demo credits=0 有预置报告',
  `mode=${demo.json.mode} credits=${demo.json.reportCredits} reports=${demo.json.reports?.length}`,
  demo.json.ok &&
    demo.json.mode === 'demo' &&
    demo.json.reportCredits === 0 &&
    (demo.json.reports?.length || 0) >= 1,
)
record(
  'Demo 订单非真实交易',
  'orders[].env=demo 或 note 含非真实',
  `env=${demo.json.orders?.[0]?.env} note=${demo.json.orders?.[0]?.note || ''}`,
  demo.json.orders?.[0]?.env === 'demo' ||
    String(demo.json.orders?.[0]?.note || '').includes('非真实'),
)

const create = await req('/api/pay/create', { method: 'POST' })
const hasHtml = Boolean(create.json.paymentHtml && create.json.paymentHtml.includes('form'))
record(
  '沙箱下单 create',
  'ok + sandbox + paymentHtml form',
  `ok=${create.json.ok} mode=${create.json.mode} outTradeNo=${create.json.outTradeNo} hasHtml=${hasHtml}`,
  create.json.ok && create.json.mode === 'sandbox' && hasHtml,
)

const outTradeNo = create.json.outTradeNo
const query = await req(`/api/pay/query?out_trade_no=${encodeURIComponent(outTradeNo || '')}`)
record(
  '查单 query（未付款）',
  '本地订单 WAIT_BUYER_PAY，不发放额度',
  `status=${query.json.order?.status} granted=${query.json.granted} env=${query.json.order?.env}`,
  query.json.ok &&
    query.json.order?.status === 'WAIT_BUYER_PAY' &&
    query.json.granted === false &&
    query.json.order?.env === 'sandbox',
)

const demoReport = await req('/api/workbench/reports', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ inquiryIds: ['inq1', 'inq2'], demo: true }),
})
record(
  'Demo 生成报告',
  '返回预置报告且 credits=0',
  `ok=${demoReport.json.ok} source=${demoReport.json.report?.source} credits=${demoReport.json.reportCredits}`,
  demoReport.json.ok &&
    demoReport.json.report?.source === 'demo' &&
    demoReport.json.reportCredits === 0,
)

const paidReport = await req('/api/workbench/reports', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ inquiryIds: ['inq1'] }),
})
record(
  '无额度正式报告被拒',
  '402 / no_report_credits',
  `status=${paidReport.status} error=${paidReport.json.error}`,
  paidReport.status === 402 && paidReport.json.error === 'no_report_credits',
)

const payPage = await fetch(`${BASE}/pay`)
record('支付页可打开', 'HTTP 200', `status=${payPage.status}`, payPage.status === 200)

const returnPage = await fetch(`${BASE}/pay/return`)
record(
  '回跳页路由可用',
  'HTTP 200（无单号时中性态）',
  `status=${returnPage.status}`,
  returnPage.status === 200,
)

record(
  '沙箱买家真付 → notify/query 发额度',
  '人工在沙箱收银台完成付款后验证',
  '未执行（待人工沙箱付款）',
  false,
  '待人工沙箱付款',
)

const passed = rows.filter((r) => r.pass).length
const failed = rows.filter((r) => !r.pass && r.note !== '待人工沙箱付款').length
const pending = rows.filter((r) => r.note === '待人工沙箱付款').length

const summary = {
  base: BASE,
  at: new Date().toISOString(),
  passed,
  failed,
  pendingManual: pending,
  rows,
}

console.log('\nSUMMARY', { passed, failed, pendingManual: pending })
import { writeFileSync, mkdirSync } from 'node:fs'
mkdirSync('D:/江门产业数字化资料/外贸询盘工作台/docs', { recursive: true })
writeFileSync(
  'D:/江门产业数字化资料/外贸询盘工作台/docs/payathon-smoke-results.json',
  JSON.stringify(summary, null, 2),
)
console.log('wrote docs/payathon-smoke-results.json')
