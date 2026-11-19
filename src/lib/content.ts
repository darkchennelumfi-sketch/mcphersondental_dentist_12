import { z } from "zod";

export const business = {
  name: "John McPherson Dental",
  tagline: "Your Laramie, Wyoming Dentist",
  phone: "(307) 742-2328",
  phoneHref: "tel:+13077422328",
  email: "mcphersondental@gmail.com",
  address: "1255 N. 15th Street",
  city: "Laramie, Wyoming",
  hours: "Open Mon-Fri, 8-12 and 1-5",
  since: 2004,
  insurance: "Delta Dental Insurance",
  telegram: null,
  social: {
    facebook: "https://www.facebook.com/JohnRMcPhersonDDS",
    instagram: "https://www.instagram.com/drjohnmcpherson/",
    linkedin:
      "https://www.linkedin.com/company/john-r.-mcpherson-d.d.s.-p.c.",
  },
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=1255+N.+15th+Street+Laramie+Wyoming",
  reviewsUrl:
    "https://www.google.com/search?q=john+mcpherson+dental&oq=john+mcpherson+dental&aqs=chrome..69i57j69i64j69i60l3j69i64.7335j0j4&sourceid=chrome&ie=UTF-8#lrd=0x8768905d91bad65b:0x286182c5ca48b5e7,1,,,",
  schedulingUrl:
    "https://www.smilereminder.com/sr/schedule/anon.do?id=77f41c0763e407dc",
} as const;

export type NavigationItem = {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
};

export const navigation: NavigationItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About",
    href: "/about",
    children: [
      { label: "About the practice", href: "/about" },
      { label: "Our team", href: "/our-team" },
      { label: "Our office", href: "/our-office" },
    ],
  },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "All services", href: "/services" },
      { label: "Cleanings", href: "/services/cleanings" },
      {
        label: "Dental exams & X-rays",
        href: "/services/dental-exams-x-rays",
      },
      { label: "Fillings", href: "/services/fillings" },
      { label: "Extractions", href: "/services/extractions" },
      {
        label: "Crowns, bridges & veneers",
        href: "/services/crowns-bridges-veneers",
      },
      { label: "Same visit crowns", href: "/services/crowns-bridges-veneers#crowns" },
      { label: "Whitening", href: "/services/whitening" },
      { label: "Smile makeover", href: "/services/smile-makeover" },
      { label: "SureSmile aligners", href: "/services/suresmile-aligners" },
    ],
  },
  { label: "New patients", href: "/new-patients" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Education", href: "/education" },
  { label: "Contact", href: "/contact-us" },
];

export type ServiceCategory =
  | "Preventive"
  | "Restorative"
  | "Cosmetic"
  | "Orthodontics";

export type Service = {
  slug: string;
  name: string;
  shortName: string;
  category: ServiceCategory;
  icon: "sparkles" | "scan" | "fill" | "extract" | "crown" | "sun" | "smile" | "align";
  short: string;
  intro: string;
  details: string[];
  faqIds: string[];
  related: string[];
  highlight?: { id?: string; title: string; body: string; cta?: string };
};

export const services: Service[] = [
  {
    slug: "cleanings",
    name: "Cleanings",
    shortName: "Cleanings",
    category: "Preventive",
    icon: "sparkles",
    short:
      "Our hygienists are the best in town. You’ll love that “fresh from the dentist” feeling!",
    intro:
      "Our hygienists are the best in town. You’ll love that “fresh from the dentist” feeling! Regular cleanings are the simplest way to keep small problems small.",
    details: [
      "Visit the dentist at least twice a year, or more often if your dental hygienist deems it necessary.",
      "Regular cleanings and dental exams give you the best chance of detecting early decay and disease that you may or may not feel.",
      "Catching these conditions early can help control them before they get worse.",
      "Between visits, brush at least twice a day and floss at least once per day.",
    ],
    faqIds: ["visit", "brush"],
    related: ["dental-exams-x-rays", "fillings", "crowns-bridges-veneers"],
  },
  {
    slug: "dental-exams-x-rays",
    name: "Dental Exams & X-Rays",
    shortName: "Exams & X-rays",
    category: "Preventive",
    icon: "scan",
    short:
      "Regular cleanings & dental exams give you the best chance of detecting early decay and disease.",
    intro:
      "Regular cleanings & dental exams ensures the best chance of detecting early decay and disease that you may or may not feel. Our equipment is optimized for diagnosis and long-lasting treatment.",
    details: [
      "Visit the dentist at least twice a year, or more often if your dental hygienist deems it necessary.",
      "Catching conditions early can help control them before they get worse.",
      "Our equipment is optimized for diagnosis and long-lasting treatment.",
      "We are committed to education and state of the art technologies.",
    ],
    faqIds: ["visit", "periodontal"],
    related: ["cleanings", "fillings", "extractions"],
  },
  {
    slug: "fillings",
    name: "Fillings",
    shortName: "Fillings",
    category: "Restorative",
    icon: "fill",
    short:
      "When treating a cavity, our doctors will remove the decayed portion of the tooth and fill it with another substance.",
    intro:
      "When treating a cavity, our doctors will remove the decayed portion of the tooth and fill it with another substance. We explain your options so you can make the best choice for you.",
    details: [
      "We remove the decayed portion of the tooth.",
      "We fill the tooth with another substance.",
      "Catching decay early gives you the best chance of controlling it before it gets worse.",
      "Treatment options are explained so you can make the best choice for you.",
    ],
    faqIds: ["visit", "periodontal"],
    related: ["cleanings", "dental-exams-x-rays", "crowns-bridges-veneers"],
  },
  {
    slug: "extractions",
    name: "Extractions",
    shortName: "Extractions",
    category: "Restorative",
    icon: "extract",
    short:
      "A dental extraction is a procedure to remove a tooth from the mouth, most commonly when a tooth is damaged beyond repair.",
    intro:
      "A dental extraction is a procedure to remove a tooth from the mouth. This is most commonly required if a tooth is damaged beyond repair.",
    details: [
      "A tooth is damaged beyond repair.",
      "The tooth needs to be removed from the mouth.",
      "Our team will explain the procedure and your options.",
      "Personalized care with your comfort in mind.",
    ],
    faqIds: ["visit", "periodontal"],
    related: ["fillings", "crowns-bridges-veneers", "dental-exams-x-rays"],
  },
  {
    slug: "crowns-bridges-veneers",
    name: "Crowns, Bridges & Veneers",
    shortName: "Crowns & veneers",
    category: "Cosmetic",
    icon: "crown",
    short:
      "For patients that have chipped, damaged, missing or discolored teeth, we want to help you get the beautiful smile you deserve.",
    intro:
      "For patients that have chipped, damaged, missing or discolored teeth, we want to help you get the beautiful smile you deserve.",
    details: [
      "For chipped teeth",
      "For damaged teeth",
      "For missing teeth",
      "For discolored teeth",
    ],
    faqIds: ["cosmetic", "visit"],
    related: ["whitening", "smile-makeover", "suresmile-aligners"],
    highlight: {
      id: "crowns",
      title: "Same Visit Crowns",
      body: "Ask our team whether a same visit crown is right for you.",
      cta: "Ask about same visit crowns",
    },
  },
  {
    slug: "whitening",
    name: "Whitening",
    shortName: "Whitening",
    category: "Cosmetic",
    icon: "sun",
    short:
      "Whitening is one of several procedures that can help with your smile, alongside crowns and veneers.",
    intro:
      "Yes! We do several procedures that can help with your smile, including whitening, crowns and veneers. You can get a free Smile Makeover consultation.",
    details: [
      "Whitening is one of several procedures that can help with your smile.",
      "Crowns and veneers are also available for chipped, damaged, missing or discolored teeth.",
      "Treatment options let you make the best choice for you.",
      "Personalized care with your comfort in mind.",
    ],
    faqIds: ["cosmetic"],
    related: ["smile-makeover", "crowns-bridges-veneers", "cleanings"],
    highlight: {
      title: "Free Smile Makeover consultation",
      body: "Talk through whitening and the other options that are right for your smile.",
      cta: "Request your consultation",
    },
  },
  {
    slug: "smile-makeover",
    name: "Smile Makeover",
    shortName: "Smile makeover",
    category: "Cosmetic",
    icon: "smile",
    short:
      "You can get a free Smile Makeover consultation to plan the smile you deserve.",
    intro:
      "You can get a free Smile Makeover consultation. We do several procedures that can help with your smile, including whitening, crowns and veneers.",
    details: [
      "Free Smile Makeover consultation.",
      "Whitening, crowns and veneers available.",
      "For chipped, damaged, missing or discolored teeth.",
      "Treatment options so you can make the best choice for you.",
    ],
    faqIds: ["cosmetic"],
    related: ["whitening", "crowns-bridges-veneers", "suresmile-aligners"],
    highlight: {
      title: "Free Smile Makeover consultation",
      body: "Tell us what you would like to change about your smile. We will walk you through the options.",
      cta: "Request your free consultation",
    },
  },
  {
    slug: "suresmile-aligners",
    name: "SureSmile Aligners",
    shortName: "SureSmile",
    category: "Orthodontics",
    icon: "align",
    short:
      "SureSmile Aligners are one of the treatment options available at our office.",
    intro:
      "SureSmile Aligners are one of the treatment options available at our office. Treatment options let you make the best choice for you.",
    details: [
      "SureSmile Aligners are available at our office.",
      "Treatment options are explained so you can make the best choice.",
      "Personalized care with your comfort in mind.",
      "Friendly and caring staff taking care of your needs.",
    ],
    faqIds: ["cosmetic", "visit"],
    related: ["smile-makeover", "crowns-bridges-veneers", "cleanings"],
  },
];

export type Faq = {
  id: string;
  question: string;
  answer: string;
  group: string;
};

export const faqs: Faq[] = [
  {
    id: "visit",
    question: "How often should I visit a dentist?",
    answer:
      "You should visit the dentist at least twice a year, or more often if your dental hygienist deems it necessary. Getting regular cleanings & dental exams ensures the best chance of detecting early decay and disease that you may or may not feel. Catching these conditions early can help control them before they get worse.",
    group: "Preventive care",
  },
  {
    id: "brush",
    question: "How often should I brush & floss?",
    answer:
      "You should brush your teeth at least twice a day, once in the morning and once in the evening before bed. You should also floss at least once per day.",
    group: "Preventive care",
  },
  {
    id: "periodontal",
    question: "What is periodontal disease?",
    answer:
      "Periodontal or gum disease is an infection in the gum and bone that hold your teeth in place. Gum disease typically occurs when plaque builds up on the teeth and hardens, often due to poor brushing and flossing habits. The early stage of periodontal disease is when the gums become red and swollen, known as gingivitis. As the disease progresses, the gums can begin to bleed and gum recession will occur and eventually tooth loss.",
    group: "Dental concepts",
  },
  {
    id: "cosmetic",
    question: "Do you do cosmetic dentistry?",
    answer:
      "Yes! We do several procedures that can help with your smile, including whitening, crowns and veneers. You can get a free Smile Makeover consultation.",
    group: "Cosmetic dentistry",
  },
  {
    id: "insurance",
    question: "What insurance do you take?",
    answer:
      "Currently, we are providers for Delta Dental Insurance. If you have different insurance, we are happy to submit your bill to them. Contact us for more information.",
    group: "Office & insurance",
  },
  {
    id: "children",
    question: "Do you see children?",
    answer:
      "We sure do! We love kids. We usually start seeing children at age 3. We want your kids to have a positive dental experience, so we start with a “happy visit” where we introduce them to their dentist and dental hygienist. A “no pressure” first appointment. If they are loving the experience, we will proceed with cleaning and polishing.",
    group: "Children",
  },
];

export const testimonials = [
  {
    quote:
      "Dr. McPherson is very professional and I was extremely satisfied with my visits. I believe he is trustworthy, and up-to-date with all new procedures. I would highly recommend him.",
    name: "Carolyn Paulekas",
  },
  {
    quote:
      "Ditched my last dentist, interviewed every dentist in Laramie, chose McPherson and glad I did. Impressed by the service, knowledge, and humanity of the staff. Found out later that my girlfriend and friends go here too!",
    name: "Tad Meister",
  },
  {
    quote:
      "My hygienist, Tanna, is wonderful. She does an amazing job keeping my teeth clean and is as gentle as possible. Something I really appreciate, especially with my teeth being extra sensitive. Dr. McPherson is a great dentist, highly recommend the whole office.",
    name: "Tessa Satake",
  },
] as const;

export const values = [
  {
    title: "Care with comfort in mind",
    body: "Personalized care with your comfort in mind.",
    icon: "heart" as const,
  },
  {
    title: "Options that fit you",
    body: "Treatment options so you can make the best choice for you.",
    icon: "sliders" as const,
  },
  {
    title: "People who care",
    body: "Friendly and caring staff taking care of your needs.",
    icon: "users" as const,
  },
  {
    title: "Evidence based",
    body: "Evidence based practice with the latest technology.",
    icon: "shield" as const,
  },
];

export const officeFeatures = [
  {
    title: "Latest In Technology",
    body: "We make sure that our equipment is optimized for diagnosis and long-lasting treatment.",
    image: "/assets/images/xrayMachine2.jpg",
    alt: "Digital X-ray equipment at John McPherson Dental",
    width: 1000,
    height: 750,
  },
  {
    title: "Modern Comfortable Design",
    body: "Warm colors and Wyoming decor make our office a welcoming place for you and your family.",
    image: "/assets/images/waiting_room_2.jpg",
    alt: "Comfortable waiting room with warm colors",
    width: 1000,
    height: 750,
  },
  {
    title: "Full OSHA Compliance",
    body: "We take your safety seriously. We adhere to all rules and guidelines that are created to do so.",
    image: "/assets/images/sterilize.jpg",
    alt: "Sterilization area at John McPherson Dental",
    width: 1000,
    height: 750,
  },
] as const;

export const stats = [
  { value: 2004, suffix: "", label: "Practicing in Laramie since" },
  { value: 2, suffix: "×", label: "Visits a year recommended" },
  { value: 1, suffix: "×", label: "Floss at least once a day" },
  { value: 3, suffix: "", label: "Age we welcome children" },
] as const;

export const team = [
  {
    initials: "JM",
    name: "Dr. John McPherson",
    role: "Dentist",
    bio: "John McPherson has been practicing in Laramie since 2004. Patients describe him as professional, trustworthy, and up-to-date with all new procedures.",
    quote:
      "Dr. McPherson is very professional and I was extremely satisfied with my visits. I believe he is trustworthy, and up-to-date with all new procedures.",
    quoteBy: "Carolyn Paulekas",
    featured: true,
  },
  {
    initials: "T",
    name: "Tanna",
    role: "Dental Hygienist",
    bio: "Our hygienists are the best in town. Tanna is named by patients for doing an amazing job keeping teeth clean and being as gentle as possible.",
    quote:
      "My hygienist, Tanna, is wonderful. She does an amazing job keeping my teeth clean and is as gentle as possible.",
    quoteBy: "Tessa Satake",
    featured: false,
  },
  {
    initials: "JD",
    name: "Front office & clinical team",
    role: "Patient care",
    bio: "Friendly and caring staff taking care of your needs. We are dedicated to providing excellent patient-centered dentistry in a caring and professional manner.",
    quote:
      "Impressed by the service, knowledge, and humanity of the staff.",
    quoteBy: "Tad Meister",
    featured: false,
  },
] as const;

export const archives = ["June 2024", "May 2024"] as const;
export const blogCategories = ["Dental Concepts", "Preventive Care"] as const;

const serviceSchema = z.object({
  slug: z.string().min(1),
  name: z.string().min(1),
  shortName: z.string().min(1),
  category: z.enum(["Preventive", "Restorative", "Cosmetic", "Orthodontics"]),
  icon: z.enum([
    "sparkles",
    "scan",
    "fill",
    "extract",
    "crown",
    "sun",
    "smile",
    "align",
  ]),
  short: z.string().min(20),
  intro: z.string().min(20),
  details: z.array(z.string().min(5)).min(1),
  faqIds: z.array(z.string()),
  related: z.array(z.string()),
  highlight: z
    .object({
      id: z.string().optional(),
      title: z.string(),
      body: z.string(),
      cta: z.string().optional(),
    })
    .optional(),
});

export const servicesSchema = z.array(serviceSchema);

export type Testimonial = (typeof testimonials)[number];
export type OfficeFeature = (typeof officeFeatures)[number];

export function getService(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}

export function getFaqs(ids: string[]): Faq[] {
  return ids
    .map((id) => faqs.find((faq) => faq.id === id))
    .filter((faq): faq is Faq => Boolean(faq));
}

servicesSchema.parse(services);
