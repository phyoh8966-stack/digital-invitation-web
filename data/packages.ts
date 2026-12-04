import { siteConfig } from "@/config/site";

export type Package = {
  id: string;
  number: string;
  name: string;
  price: string;
  sampleUrl: string;
  features: string[];
  photoCount: string;
  highlight?: boolean;
};

export const packages: Package[] = [
  {
    id: "basic",
    number: "01",
    name: "Basic Package",
    price: "50,000 Ks",
    sampleUrl: siteConfig.samples.basic.sampleUrl,
    photoCount: "3–5 photos",
    features: [
      "Onepage ဖိတ်စာဒီဇိုင်း",
      "Countdown Time",
      "ဖိတ်ကြားလွှာ",
      "Prewedding photo (3-5)",
      "Google Map",
      "K Pay / Wave QR",
      "Background music",
    ],
  },
  {
    id: "standard",
    number: "02",
    name: "Standard Package",
    price: "80,000 Ks",
    sampleUrl: siteConfig.samples.standard.sampleUrl,
    photoCount: "10 photos",
    features: [
      "Basic Package ပါဝင်ချက်များအားလုံး",
      "RSVP (တက်ရောက်မည့်လူဦးရေ အတည်ပြုခြင်း နှင့်ဆုတောင်းစာ ပေးပို့ခြင်း)",
      "Pre-wedding Photo (10)",
      "Dress Code",
      "Background Music (စိတ်ကြိုက် ရွေးချယ်နိုင်ခြင်း)",
    ],
  },
  {
    id: "vip",
    number: "03",
    name: "VIP Package",
    price: "120,000 Ks",
    sampleUrl: siteConfig.samples.vip.sampleUrl,
    photoCount: "20 photos + album",
    features: [
      "Standard Package ပါဝင်ချက်များအားလုံး",
      "Pre-wedding Photo (20) & Album အဖြစ်သိမ်းဆည်းနိုင်ခြင်း",
      "Contact Us",
      "Intro Animation",
      "QR Code With Custom Photo",
    ],
  },
  {
    id: "vvip",
    number: "04",
    name: "VVIP Package",
    price: "150,000 Ks",
    sampleUrl: siteConfig.samples.vvip.sampleUrl,
    photoCount: "20 photos + album",
    highlight: true,
    features: [
      "VIP Package ပါဝင်ချက်များအားလုံး",
      "Blessing Message",
      "Theme Changing (3 Color)",
      "Invitation with 2 Version (မြန်မာ / Eng)",
    ],
  },
  {
    id: "custom",
    number: "05",
    name: "CUSTOM CODING",
    price: "200,000 Ks",
    sampleUrl: siteConfig.samples.custom.sampleUrl,
    photoCount: "Custom selection",
    features: ["Font", "Theme Color", "Icon", "Add Video Clip", "Custom Design"],
  },
];

export const comparisonFeatures = [
  { name: "Invitation design", values: ["One page", "One page", "One page", "One page", "Custom"] },
  { name: "Pre-wedding photos", values: ["3–5", "10", "20", "20", "Custom"] },
  { name: "Photo album", values: [false, false, true, true, "Custom"] },
  { name: "Countdown & Google Map", values: [true, true, true, true, "Custom"] },
  { name: "RSVP & blessings", values: [false, true, true, true, "Custom"] },
  { name: "Music & dress code", values: ["Music", true, true, true, "Custom"] },
  { name: "Intro animation & contact", values: [false, false, true, true, "Custom"] },
  { name: "Theme & language options", values: [false, false, false, "3 colors · 2 versions", "Custom"] },
  { name: "Custom design", values: [false, false, false, false, true] },
] as const;
