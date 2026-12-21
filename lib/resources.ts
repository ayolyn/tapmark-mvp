export type ResourceArticle = {
  slug: string;
  category: string;
  readTime: string;
  title: string;
  summary: string;
  answerFirst: string;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
};

export const RESOURCE_ARTICLES: ResourceArticle[] = [
  {
    slug: 'ntag215-vs-ntag424-dna',
    category: 'Hardware Guide',
    readTime: '4 min read',
    title: 'NTAG215 vs NTAG424 DNA: Honest Guide to NFC Product Verification',
    summary:
      'What standard NFC tags can and cannot prove, and when fashion brands should upgrade to cryptographic anti-clone silicon.',
    answerFirst:
      'NTAG215 is a standard NFC Forum Type 2 chip with 504 bytes of memory—ideal for storing a unique product URL and confirming database registration. NTAG424 DNA is a cryptographic authentication chip that generates a dynamic, tap-unique SUN/CMAC signature so the server can reject cloned tags.',
    sections: [
      {
        heading: 'What NTAG215 does well (Level 1 Registry)',
        paragraphs: [
          'NTAG215 chips are affordable, widely available as washable woven labels or hangtag cards, and readable by every modern iPhone and Android smartphone without an app.',
          'When paired with TAPMARK, each NTAG215 stores a 256-bit random URL token (stored server-side as a SHA-256 hash). Customers tap the garment to see its official product record, care guide, brand story, and registry status.',
        ],
      },
      {
        heading: 'The honest limitation of standard NFC chips',
        paragraphs: [
          'Because a standard NTAG215 tag serves a static URL, someone with a basic NFC reader can copy that URL onto another blank tag. That is why TAPMARK never markets NTAG215 scans as cryptographic proof of physical authenticity—we clearly display "Registered in product database."',
        ],
      },
      {
        heading: 'When to step up to NTAG424 DNA (Level 3 Security)',
        paragraphs: [
          'For high-value luxury pieces, limited footwear drops, or brands facing active counterfeiting, NTAG424 DNA appends an encrypted counter and CMAC signature to the URL on every tap. Even if a counterfeiter copies the URL, the server immediately detects a replay and rejects it.',
        ],
      },
    ],
  },
  {
    slug: 'nfc-vs-rfid',
    category: 'Technology',
    readTime: '3 min read',
    title: 'NFC vs RFID for Fashion Brands: Which Tag Belongs in Your Garment?',
    summary:
      'Why UHF RFID powers back-of-house warehouse inventory while NFC powers direct-to-consumer smartphone experiences.',
    answerFirst:
      'NFC (Near-Field Communication) is a short-range subset of RFID operating at 13.56 MHz that works natively with customer smartphones from 1–4 cm away. UHF RFID operates at 860–960 MHz for bulk warehouse scanning from several meters away, but requires dedicated handheld scanners and cannot be read by consumer phones.',
    sections: [
      {
        heading: 'Choose NFC for customer-facing digital product identity',
        paragraphs: [
          'If you want a customer to tap their phone against a shirt, sneaker, or luxury box to verify its record and connect with your brand, NFC is the right technology. Every iPhone since XS and nearly every Android phone reads NFC out of the box.',
        ],
      },
      {
        heading: 'Choose UHF RFID for bulk warehouse logistics',
        paragraphs: [
          'If your primary goal is counting 500 boxes on a pallet in two seconds inside a distribution centre, UHF RFID is built for speed and range—not consumer interaction.',
        ],
      },
    ],
  },
  {
    slug: 'how-nfc-product-verification-works',
    category: 'Architecture',
    readTime: '4 min read',
    title: 'How Tap-to-Verify Works Without a Mobile App',
    summary:
      'From 256-bit high-entropy URLs and SHA-256 hashing to sub-second mobile verification pages.',
    answerFirst:
      'Tap-to-verify works by writing a unique HTTPS verification URL onto an NFC tag as an NDEF URI record. When a smartphone touches the tag, its operating system opens that URL in the default browser, and the backend verifies the token hash to return the product record and log the scan.',
    sections: [
      {
        heading: '1. Never store database IDs or customer data on the chip',
        paragraphs: [
          'Sequential URLs like /p/AYO-001 can be guessed by anyone. Instead, TAPMARK generates a 256-bit cryptographically random token for every physical tag and stores only its SHA-256 hash in PostgreSQL.',
        ],
      },
      {
        heading: '2. Scoped lookup and privacy-safe scan telemetry',
        paragraphs: [
          'When the customer opens /p/[token], a tightly scoped database function checks whether the tag is active, flagged, or revoked, logs a privacy-conscious verification event (without creepy fingerprinting), and renders the brand-customised mobile page in under a second.',
        ],
      },
    ],
  },
];

export function getResourceBySlug(slug: string) {
  return RESOURCE_ARTICLES.find((a) => a.slug === slug) ?? null;
}
