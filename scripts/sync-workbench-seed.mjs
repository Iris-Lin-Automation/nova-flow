import { readFileSync, writeFileSync } from 'node:fs'

const src = 'D:/江门产业数字化资料/外贸询盘工作台/src/data/seed.ts'
const dst = 'D:/Projects/nova-flow/lib/workbench-db/seed-data.ts'
const s = readFileSync(src, 'utf8')
const d = readFileSync(dst, 'utf8')

function getExport(name) {
  const re = new RegExp(`export const ${name}[\\s\\S]*?(?=\\nexport const |\\n$)`)
  const m = s.match(re)
  if (!m) throw new Error(`missing ${name}`)
  return m[0].trimEnd()
}

const customers = getExport('customers')
const inquiries = getExport('inquiries')
const demoFollowUps = getExport('demoFollowUps')

let out = d.replace(
  /export const customers:[\s\S]*?(?=\nexport const faqs)/,
  `${customers}\n\n`,
)
out = out.replace(/export const inquiries:[\s\S]*$/, `${inquiries}\n\n${demoFollowUps}\n`)
out = out.replace(
  "import type { Customer, FaqItem, Inquiry, Product, ProductDoc } from './types'",
  "import type { Customer, FaqItem, FollowUpTask, Inquiry, Product, ProductDoc } from './types'",
)
writeFileSync(dst, out)
console.log('synced seed-data bytes', out.length)
