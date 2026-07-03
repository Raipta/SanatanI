export type Category =
  | "Scriptures"
  | "Deities"
  | "Festivals"
  | "Temples"
  | "Practice"
  | "Philosophy";

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  category: Category;
  author: string;
  date: string;
  wordCount: number;
  devanagari?: string;
  content: string[];
  featured?: boolean;
}

export interface Temple {
  slug: string;
  name: string;
  deity: string;
  location: string;
  state: string;
  description: string;
}

export interface Festival {
  slug: string;
  name: string;
  devanagari: string;
  season: string;
  description: string;
}

export const categories: Category[] = [
  "Scriptures",
  "Deities",
  "Festivals",
  "Temples",
  "Practice",
  "Philosophy",
];

export const articles: Article[] = [
  {
    slug: "essence-of-bhagavad-gita",
    title: "The Essence of the Bhagavad Gita: Duty, Devotion and the Self",
    excerpt:
      "A guide to the eighteen chapters of the Gita and how Krishna's counsel to Arjuna speaks to the dilemmas of everyday life.",
    category: "Scriptures",
    author: "Devika Rao",
    date: "2026-05-14",
    wordCount: 1200,
    devanagari: "श्रीमद् भगवद्गीता",
    featured: true,
    content: [
      "Set on the battlefield of Kurukshetra, the Bhagavad Gita opens with Arjuna's despair — a warrior unwilling to fight kin, teachers and friends arrayed on the opposing side.",
      "Krishna's response is not a simple command to fight, but a layered teaching on duty (dharma), the nature of the self (atman), and the paths of devotion, knowledge and action.",
      "Karma Yoga, the path of selfless action, asks us to perform our duties without attachment to outcomes — a principle as relevant to a modern workplace as to an ancient battlefield.",
      "Bhakti Yoga, the path of devotion, offers surrender to the divine as a route accessible to all, regardless of scholarship or ritual precision.",
      "Jnana Yoga, the path of knowledge, invites the seeker to discriminate between the eternal self and the impermanent body — the central insight that death cannot touch what was never born.",
      "Read together, the eighteen chapters form less a single doctrine than a spectrum of paths, each valid, each suited to a different temperament.",
    ],
  },
  {
    slug: "who-is-ganesha",
    title: "Ganesha: The Remover of Obstacles and Lord of New Beginnings",
    excerpt:
      "Why every Hindu ritual begins with an invocation to the elephant-headed god, and what his form teaches about wisdom.",
    category: "Deities",
    author: "Arjun Mehta",
    date: "2026-04-02",
    wordCount: 950,
    devanagari: "श्री गणेशाय नमः",
    featured: true,
    content: [
      "Ganesha's large ears, small eyes and wide head are read as an iconographic instruction: listen more, look closely, think broadly.",
      "As Vighnaharta, the remover of obstacles, he is invoked at the start of ceremonies, journeys and new ventures — not to guarantee ease, but to meet difficulty with steadiness.",
      "The story of his birth, and his devotion to his mother Parvati, is often cited as the origin of his elephant head, restored to life by Shiva after a great misunderstanding.",
      "His vehicle, the small mouse, is said to represent the mind — swift, restless, and capable of gnawing through any obstacle when guided by wisdom.",
    ],
  },
  {
    slug: "diwali-festival-of-lights",
    title: "Diwali: The Festival of Lights and the Triumph of Dharma",
    excerpt:
      "The story, rituals and regional variations behind the five days of Diwali, from Dhanteras to Bhai Dooj.",
    category: "Festivals",
    author: "Devika Rao",
    date: "2026-03-20",
    wordCount: 1100,
    devanagari: "दीपावली",
    content: [
      "Diwali marks Rama's return to Ayodhya after fourteen years of exile and his victory over Ravana — the people of Ayodhya are said to have lit rows of oil lamps to welcome him home.",
      "The five days of the festival each carry their own significance: Dhanteras for prosperity, Naraka Chaturdashi for the defeat of a tyrant, Lakshmi Puja for wealth and abundance, Govardhan Puja for gratitude, and Bhai Dooj for the bond between siblings.",
      "Regional traditions vary widely — in Bengal, the same night is dedicated to Kali Puja, while in parts of South India the emphasis falls on Naraka Chaturdashi.",
      "At its heart, Diwali is a festival of light overcoming darkness and knowledge overcoming ignorance, expressed through diyas, rangoli and shared sweets.",
    ],
  },
  {
    slug: "meaning-of-om",
    title: "Om: The Sound Before Creation",
    excerpt:
      "What the syllable Om represents in the Upanishads, and how it is used in meditation and daily practice.",
    category: "Philosophy",
    author: "Ravi Iyer",
    date: "2026-02-11",
    wordCount: 800,
    devanagari: "ॐ",
    content: [
      "The Mandukya Upanishad describes Om as encompassing all states of consciousness — waking, dreaming, deep sleep, and a fourth, transcendent state.",
      "Its three sounds — A, U, M — are traditionally mapped onto creation, preservation and dissolution, with the silence that follows representing the unmanifest absolute.",
      "In daily practice, Om is chanted at the start of prayers and meditation, used both as a sound to focus the mind and as a symbol placed at the threshold of homes and temples.",
    ],
  },
  {
    slug: "how-to-begin-daily-puja",
    title: "How to Begin a Daily Puja Practice at Home",
    excerpt:
      "A practical, beginner-friendly guide to setting up a home altar and a simple daily routine of worship.",
    category: "Practice",
    author: "Arjun Mehta",
    date: "2026-06-01",
    wordCount: 1000,
    content: [
      "A home altar need not be elaborate — a clean, quiet corner with an image or murti of your chosen deity, a diya, and space to sit comfortably is enough to begin.",
      "A simple daily sequence might include lighting a lamp, offering water or flowers, reciting a short prayer or mantra, and sitting in quiet reflection for a few minutes.",
      "Consistency matters more than complexity — a five-minute practice repeated daily builds more steadiness than an elaborate ritual performed occasionally.",
      "Over time, many practitioners add elements such as incense, a specific mantra count using a mala, or reading a verse from a chosen scripture.",
    ],
  },
  {
    slug: "char-dham-yatra-guide",
    title: "Char Dham Yatra: A Pilgrim's Guide to the Four Sacred Sites",
    excerpt:
      "An overview of Badrinath, Dwarka, Puri and Rameswaram — the four abodes that define the Char Dham pilgrimage.",
    category: "Temples",
    author: "Ravi Iyer",
    date: "2026-01-18",
    wordCount: 1150,
    content: [
      "The Char Dham — Badrinath in the north, Dwarka in the west, Puri in the east and Rameswaram in the south — were established as a pilgrimage circuit by Adi Shankaracharya.",
      "Each site is associated with a distinct form of the divine: Badrinath with Vishnu in meditation, Dwarka with Krishna's kingdom, Puri with Jagannath, and Rameswaram with Shiva and the Ramayana.",
      "Together, the four sites are said to symbolically encompass the entire subcontinent, and completing the circuit is considered by many pilgrims a journey of a lifetime.",
    ],
  },
];

export const temples: Temple[] = [
  {
    slug: "kashi-vishwanath",
    name: "Kashi Vishwanath Temple",
    deity: "Shiva",
    location: "Varanasi",
    state: "Uttar Pradesh",
    description:
      "One of the twelve Jyotirlingas, standing on the western bank of the Ganges in one of the world's oldest continuously inhabited cities.",
  },
  {
    slug: "tirupati-balaji",
    name: "Tirumala Venkateswara Temple",
    deity: "Vishnu (Venkateswara)",
    location: "Tirupati",
    state: "Andhra Pradesh",
    description:
      "Perched on the seven hills of Tirumala, it is among the most visited pilgrimage sites in the world.",
  },
  {
    slug: "meenakshi-amman",
    name: "Meenakshi Amman Temple",
    deity: "Parvati (Meenakshi) & Shiva",
    location: "Madurai",
    state: "Tamil Nadu",
    description:
      "Famed for its towering, sculpture-covered gopurams and its role as the heart of Madurai's civic and spiritual life.",
  },
  {
    slug: "somnath-temple",
    name: "Somnath Temple",
    deity: "Shiva",
    location: "Prabhas Patan",
    state: "Gujarat",
    description:
      "The first among the twelve Jyotirlingas, rebuilt several times through history, standing at the edge of the Arabian Sea.",
  },
];

export const festivals: Festival[] = [
  {
    slug: "diwali",
    name: "Diwali",
    devanagari: "दीपावली",
    season: "Autumn (Oct–Nov)",
    description: "Five days celebrating light over darkness and Rama's return to Ayodhya.",
  },
  {
    slug: "holi",
    name: "Holi",
    devanagari: "होली",
    season: "Spring (Mar)",
    description: "The festival of colours, marking the arrival of spring and the triumph of devotion over ego.",
  },
  {
    slug: "navaratri",
    name: "Navaratri",
    devanagari: "नवरात्रि",
    season: "Autumn (Sep–Oct)",
    description: "Nine nights honouring the Divine Feminine in her nine forms.",
  },
  {
    slug: "maha-shivaratri",
    name: "Maha Shivaratri",
    devanagari: "महाशिवरात्रि",
    season: "Late Winter (Feb–Mar)",
    description: "The great night of Shiva, observed with fasting, night vigils and meditation.",
  },
  {
    slug: "raksha-bandhan",
    name: "Raksha Bandhan",
    devanagari: "रक्षाबन्धन",
    season: "Monsoon (Aug)",
    description: "A thread tied in celebration of the bond of protection between siblings.",
  },
  {
    slug: "krishna-janmashtami",
    name: "Krishna Janmashtami",
    devanagari: "कृष्ण जन्माष्टमी",
    season: "Monsoon (Aug–Sep)",
    description: "Marking the birth of Krishna at midnight, with fasting, song and re-enactment.",
  },
];

export function getArticleBySlug(slug: string) {
  return articles.find((a) => a.slug === slug);
}
