export const profile = {
  name: "Aarav Shrestha",
  role: "Architecture Student",
  location: "Kathmandu, Nepal",
  email: "aarav.shrestha@studio.np",
  phone: "+977 98•••• ••••",
  socials: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "Behance", href: "https://behance.net" },
    { label: "LinkedIn", href: "https://linkedin.com" },
  ],
  summary:
    "Results-driven Sub-Architect Designer with two years of studio experience across residential and commercial building projects. Working at the intersection of vernacular craft and quiet, contemporary form.",
  education: [
    {
      school: "Kathmandu Institute of Technology",
      degree: "Diploma in Architecture",
      year: "2024",
    },
  ],
  skills: [
    "SketchUp",
    "AutoCAD",
    "Enscape",
    "Rhino",
    "Adobe Suite",
    "Design Thinking",
    "Hand Sketching",
    "Site Analysis",
  ],
};

export type Project = {
  index: string;
  title: string;
  year: string;
  type: string;
  location: string;
  area: string;
  description: string;
  images: [string, string];
};

export const projects: Project[] = [
  {
    index: "01",
    title: "Dhulikhel Resort",
    year: "2022 · Year 3",
    type: "Commercial · Hospitality",
    location: "Dhulikhel, Nepal",
    area: "106,593 ft²",
    description:
      "A commercial resort perched on the crest of Hajar Shidi hill. The proposal merges minimalist form with a contemporary architectural language, weighted toward sustainability and slow guest experience.",
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600&q=80",
    ],
  },
  {
    index: "02",
    title: "Neoclassical Villa, Newari Touch",
    year: "2021 · Year 1",
    type: "Residential",
    location: "Tokha, Nepal",
    area: "3,671 ft²",
    description:
      "A classical luxury villa carrying the vocabulary of Newari architecture. The idea is a controlled dialogue between Neoclassical proportion and the carved intimacy of local craft.",
    images: [
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1600&q=80",
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1600&q=80",
    ],
  },
  {
    index: "03",
    title: "Curved Wall Modern Villa",
    year: "2025 · Year 1",
    type: "Residential",
    location: "Bhaisepati, Nepal",
    area: "2,858 ft²",
    description:
      "A modern villa organised around a sweeping curved wall that mediates public and private volumes, softening the geometry of the plot and drawing the garden inward.",
    images: [
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1600&q=80",
      "https://images.unsplash.com/photo-1615529182904-14819c35db37?w=1600&q=80",
    ],
  },
];

export type AlbumImage = { src: string; alt: string };

export const interiors: AlbumImage[] = [
  { src: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1400&q=80", alt: "Minimal living room" },
  { src: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1400&q=80", alt: "Warm dining space" },
  { src: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1400&q=80", alt: "Bedroom render" },
  { src: "https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?w=1400&q=80", alt: "Kitchen interior" },
  { src: "https://images.unsplash.com/photo-1615529162924-f8605388461d?w=1400&q=80", alt: "Reading nook" },
  { src: "https://images.unsplash.com/photo-1616137466211-f939a420be84?w=1400&q=80", alt: "Bathroom render" },
  { src: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=1400&q=80", alt: "Corridor" },
  { src: "https://images.unsplash.com/photo-1615873968403-89e068629265?w=1400&q=80", alt: "Studio space" },
];

export const exteriors: AlbumImage[] = [
  { src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1400&q=80", alt: "Concrete facade" },
  { src: "https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=1400&q=80", alt: "Modernist house" },
  { src: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1400&q=80", alt: "White villa" },
  { src: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=1400&q=80", alt: "Courtyard" },
  { src: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=1400&q=80", alt: "Modern home dusk" },
  { src: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1400&q=80", alt: "Wood facade" },
  { src: "https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=1400&q=80", alt: "Hillside residence" },
  { src: "https://images.unsplash.com/photo-1449844908441-8829872d2607?w=1400&q=80", alt: "Cabin exterior" },
];