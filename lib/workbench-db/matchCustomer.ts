import type { Customer, Product } from './types'

export function matchCustomer(
  customers: Customer[],
  input: { email?: string; company?: string; contact?: string },
): Customer | undefined {
  const email = input.email?.trim().toLowerCase()
  if (email) {
    const byEmail = customers.find((c) => c.email.toLowerCase() === email)
    if (byEmail) return byEmail
  }

  const company = input.company?.trim().toLowerCase()
  if (company) {
    const byCompany = customers.find(
      (c) =>
        c.company.toLowerCase() === company ||
        company.includes(c.company.toLowerCase()) ||
        c.company.toLowerCase().includes(company),
    )
    if (byCompany) return byCompany
  }

  const contact = input.contact?.trim().toLowerCase()
  if (contact) {
    return customers.find((c) => c.contact.toLowerCase().includes(contact))
  }

  return undefined
}

export function matchProduct(
  products: Product[],
  text: string,
): Product | undefined {
  const lower = text.toLowerCase()
  const bySku = products.find((p) => lower.includes(p.sku.toLowerCase()))
  if (bySku) return bySku

  return products.find(
    (p) =>
      lower.includes(p.nameEn.toLowerCase()) ||
      text.includes(p.nameZh) ||
      lower.includes(p.category.toLowerCase()),
  )
}

export function parseEmailFrom(from: string): { email: string; name: string } {
  const m = from.match(/^(.*)<([^>]+)>$/)
  if (m) {
    return { name: m[1].trim().replace(/^"|"$/g, ''), email: m[2].trim() }
  }
  if (from.includes('@')) return { name: from.split('@')[0], email: from.trim() }
  return { name: from.trim(), email: '' }
}
