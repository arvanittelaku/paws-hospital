import { COMMON } from './i18n'
import { H, gallery, mapsDir, mapsEmbed, mapsSearch, u, type Hours, type Intent } from './base'
export type { Lang, Action } from './base'

// Verified on Google Maps (Dec 2026). Re-check before launch.
const PLACE = 'PAWS Hospital, Andrea Aleksi, Prishtinë'
const wk: [number, number] = [H(9), H(22)]
export const SITE = {
  name: 'PAWS Hospital Prishtinë',
  short: 'PAWS Hospital',
  tagline: { sq: 'Spital për kafshë · Prishtinë', en: 'Animal hospital · Prishtina' },
  storageKey: 'paws-lang',
  address: 'Andrea Aleksi, Prishtinë 10000, Kosovo',
  phoneDisplay: '+383 44 458 006',
  phoneHref: 'tel:+38344458006',
  rating: 5.0,
  reviews: 188,
  ratingBars: [186, 0, 0, 0, 2],
  mapsReviews: mapsSearch(PLACE),
  mapsDirections: mapsDir(PLACE),
  mapsEmbed: mapsEmbed(PLACE),
  timeZone: 'Europe/Belgrade',
  hours: [null, wk, wk, wk, wk, wk, [H(10), H(16)]] as Hours,
}

// Stock photos (Unsplash License). NOT the hospital's own photos.
export const IMG = {
  hero: u('1548199973-03cce0bbc87b', 1400, 1600),
  heroPos: 'center',
  about: u('1450778869180-41d0601e046e', 1200, 1400),
  services: ['1629909613654-28e377c37b09', '1615751072497-5f5169febe17', '1514888286974-6c03e2ca1dba', '1543466835-00a7907e9de1'].map((id) => u(id, 900, 675)),
  gallery: gallery(['1551717743-49959800b1f6', '1495360010541-f48722b34f7d', '1574158622682-e40e69881006', '1592194996308-7b43878e84a6', '1530281700549-e82e7bf110d6', '1516734212186-a967f81ad0d7']),
}

export const T = {
  sq: {
    ...COMMON.sq,
    title: 'PAWS Hospital | Spital për kafshë në Prishtinë',
    nav: [['services', 'Shërbimet'], ['reviews', 'Vlerësimet'], ['gallery', 'Galeria'], ['faq', 'Pyetje'], ['contact', 'Kontakti']] as [string, string][],
    hero: {
      eyebrow: 'Spital për kafshë · Prishtinë',
      title: 'Staf profesional, me',
      titleAccent: 'zemër për kafshët.',
      sub: 'Kujdes veterinar në një klinikë moderne dhe të pastër. Nga e hëna në të premte 09:00–22:00, të shtunën 10:00–16:00.',
      imgAlt: 'Qen i lumtur në bar (fotografi ilustruese)',
      card: { label: 'E hënë – e premte', value: 'deri 22:00', sub: 'E shtunë 10:00–16:00' },
    },
    stats: [['5.0★', 'Vlerësimi në Google'], ['188', 'Vlerësime'], ['37', 'Përmendje: staf profesional'], ['6', 'Ditë në javë']] as [string, string][],
    services: {
      eyebrow: 'Shërbimet', title: 'Kujdes i plotë për mikun tuaj.', sub: 'Shërbimet që përmenden në vlerësimet e klientëve.', ask: 'Pyesni për këtë',
      items: [
        ['Kontrolle', 'Kontrolle të rregullta për shëndetin e kafshës suaj.', 'Kontroll veterinar i një qeni (fotografi ilustruese)'],
        ['Rreze X', 'Diagnostikim me rreze X në klinikë.', 'Qen në klinikë (fotografi ilustruese)'],
        ['Kujdes para operacionit', 'Përgatitje dhe kujdes i vëmendshëm para ndërhyrjes.', 'Mace bardh e zi (fotografi ilustruese)'],
        ['Kujdes për macet e rrugës', 'Klientët përmendin ndihmën për macet e rrugës.', 'Qen me sy të ëmbël (fotografi ilustruese)'],
      ] as [string, string, string][],
      note: 'Shërbimet janë propozuar nga vlerësimet publike në Google dhe duhet të konfirmohen nga pronari.',
    },
    about: {
      eyebrow: 'Rreth nesh', title: 'Një ekip që kujdeset vërtet.',
      p: 'Në 188 vlerësime, klientët e PAWS Hospital përmendin më së shumti stafin profesional dhe të kujdesshëm, ambientin e pastër dhe klinikën moderne. Nota mesatare: 5.0.',
      points: ['Staf profesional dhe i dedikuar', 'Ambient i pastër', 'Klinikë moderne', 'Hyrje e përshtatshme për karrocë'],
      imgAlt: 'Mace dhe qen së bashku (fotografi ilustruese)',
    },
    reviews: {
      eyebrow: 'Vlerësimet', title: '5.0 nga 188 pronarë kafshësh.',
      themes: [['Staf profesional', 37], ['Staf i kujdesshëm', 29], ['Staf i dedikuar', 7], ['Ambient i pastër', 5], ['Mace të rrugës', 5], ['Kontroll falas', 4]] as [string, number][],
    },
    gallery: { eyebrow: 'Galeria', title: 'Miqtë tanë.', alts: ['Dy qen të lumtur', 'Mace mbi shkallë', 'Mace me sy të gjelbër', 'Kotele duke luajtur', 'Qen pranë detit', 'Qen dhe pronarja'] },
    faq: {
      eyebrow: 'Pyetje', title: 'Pyetjet më të shpeshta.',
      items: [
        ['Cili është orari?', 'E hënë – e premte 09:00–22:00, e shtunë 10:00–16:00. Të dielën jemi mbyllur.'],
        ['Ku ndodheni?', 'Në rrugën Andrea Aleksi, Prishtinë.'],
        ['A keni rreze X?', 'Klientët përmendin rrezet X në vlerësime. Telefononi për detaje.'],
        ['Sa kushton një kontroll?', 'Çmimi varet nga shërbimi. Na telefononi për informacion.'],
        ['A ka qasje për karrocë?', 'Po, hyrja është e përshtatshme për karrocë.'],
      ] as [string, string][],
    },
    contact: { eyebrow: 'Kontakti', title: 'Na vizitoni ose na telefononi.' },
  },
  en: {
    ...COMMON.en,
    title: 'PAWS Hospital | Animal Hospital in Prishtina',
    nav: [['services', 'Services'], ['reviews', 'Reviews'], ['gallery', 'Gallery'], ['faq', 'FAQ'], ['contact', 'Contact']] as [string, string][],
    hero: {
      eyebrow: 'Animal hospital · Prishtina',
      title: 'Professional staff,',
      titleAccent: 'with heart for animals.',
      sub: 'Veterinary care in a modern, clean clinic. Monday to Friday 09:00–22:00, Saturday 10:00–16:00.',
      imgAlt: 'Happy dog on grass (illustrative photo)',
      card: { label: 'Monday – Friday', value: 'until 22:00', sub: 'Saturday 10:00–16:00' },
    },
    stats: [['5.0★', 'Google rating'], ['188', 'Reviews'], ['37', 'Mentions: professional staff'], ['6', 'Days a week']] as [string, string][],
    services: {
      eyebrow: 'Services', title: 'Complete care for your friend.', sub: 'Services mentioned in client reviews.', ask: 'Ask about this',
      items: [
        ['Check-ups', 'Regular check-ups for your pet’s health.', 'Veterinary check-up of a dog (illustrative photo)'],
        ['X-rays', 'X-ray diagnostics in the clinic.', 'Dog at the clinic (illustrative photo)'],
        ['Pre-operation care', 'Careful preparation before a procedure.', 'Black and white cat (illustrative photo)'],
        ['Help for stray cats', 'Clients mention help with stray cats.', 'Dog with sweet eyes (illustrative photo)'],
      ] as [string, string, string][],
      note: 'Services proposed from public Google reviews; to be confirmed by the owner.',
    },
    about: {
      eyebrow: 'About', title: 'A team that truly cares.',
      p: 'Across 188 reviews, PAWS Hospital clients mostly mention the professional, caring staff, the clean environment and the modern clinic. Average rating: 5.0.',
      points: ['Professional, dedicated staff', 'Clean environment', 'Modern clinic', 'Wheelchair-accessible entrance'],
      imgAlt: 'Cat and dog together (illustrative photo)',
    },
    reviews: {
      eyebrow: 'Reviews', title: '5.0 from 188 pet owners.',
      themes: [['Professional staff', 37], ['Caring staff', 29], ['Dedicated staff', 7], ['Clean environment', 5], ['Stray cats', 5], ['Free check-up', 4]] as [string, number][],
    },
    gallery: { eyebrow: 'Gallery', title: 'Our friends.', alts: ['Two happy dogs', 'Cat on stairs', 'Green-eyed cat', 'Playful kitten', 'Dog by the sea', 'Dog with its owner'] },
    faq: {
      eyebrow: 'FAQ', title: 'Frequently asked questions.',
      items: [
        ['What are your hours?', 'Monday – Friday 09:00–22:00, Saturday 10:00–16:00. Closed on Sunday.'],
        ['Where are you?', 'On Andrea Aleksi street, Prishtina.'],
        ['Do you do X-rays?', 'Clients mention X-rays in their reviews. Call us for details.'],
        ['How much is a check-up?', 'It depends on the service. Call us for information.'],
        ['Is it wheelchair accessible?', 'Yes, the entrance is wheelchair accessible.'],
      ] as [string, string][],
    },
    contact: { eyebrow: 'Contact', title: 'Visit or call us.' },
  },
}

export const CHAT = {
  emoji: '🐾',
  sq: { title: 'Asistenti i PAWS', hello: 'Përshëndetje! 🐾 Jam asistenti virtual i PAWS Hospital. Si mund t’ju ndihmoj?', chips: ['A jeni hapur tani?', 'Orari', 'Ku ndodheni?', 'Shërbimet', 'Çmimet', 'Urgjencë'] },
  en: { title: 'PAWS Assistant', hello: "Hi! 🐾 I'm PAWS Hospital's virtual assistant. How can I help?", chips: ['Are you open now?', 'Opening hours', 'Where are you?', 'Services', 'Prices', 'Emergency'] },
}

export const CHAT_INTENTS: Intent[] = [
  { re: /urgjenc|emergjenc|helmu|gjak|aksident|emergenc|urgent|poison|bleed|accident|hit by/, sq: `Nëse është urgjencë, telefononi menjëherë në ${SITE.phoneDisplay}. Nëse jemi jashtë orarit, kontaktoni shërbimin veterinar më të afërt që është hapur.`, en: `If it's an emergency, call us right away on ${SITE.phoneDisplay}. If we're closed, please contact the nearest open veterinary service.`, actions: ['call'] },
  { re: /rreze|rontgen|x-?ray/, sq: 'Klientët përmendin rrezet X në klinikë. Telefononi për të konfirmuar dhe për termin.', en: 'Clients mention X-rays at the clinic. Call us to confirm and book.', actions: ['call'] },
  { re: /operacion|kirurg|steriliz|surgery|operation|neuter|spay/, sq: 'Për operacione dhe kujdesin para tyre, ju lutemi telefononi që veterineri t’ju këshillojë.', en: 'For surgery and pre-operation care, please call so the vet can advise you.', actions: ['call'] },
  { re: /rrug|stray/, sq: 'Klientët tanë përmendin ndihmën për macet e rrugës. Telefononi për të na treguar rastin.', en: 'Our clients mention help with stray cats. Call us to tell us about the case.', actions: ['call'] },
  { re: /karroc|wheelchair|accessib/, sq: 'Po, hyrja jonë është e përshtatshme për karrocë. ♿', en: 'Yes, our entrance is wheelchair accessible. ♿' },
]
