import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
const source=['src/content/album.ts','src/components/Contact.tsx','src/pages/ContactPage.tsx','DEPLOY.md'].map(f=>readFileSync(f,'utf8'))
const refuse=txt=>/\btel:\+?\d|contact\.phone|\bphone(Href)?\s*:|(?:\(\d{3}\)|\d{3})[. -]\d{3}[. -]\d{4}/i.test(txt)
assert(refuse('tel:+12025550100'))
assert(refuse('(202) 555-0100'))
assert(!refuse('booking@example.org'))
assert(!source.some(refuse),'Keep personal telephone contact out of this site')
assert(!source[3].includes('@gmail.com'),'Use role names in publishing notes')
assert(source[0].includes('bookingEmail:'))
for (const text of source.slice(1,3)) assert(text.includes('mailto:${contact.bookingEmail}'))
