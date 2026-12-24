export const site = {
  name: 'Abbas Travadi',
  role: 'Freelance developer in Bengaluru',
  headline: 'I build websites and tools that take manual work out of running a business.',
  intro:
    'Product websites, Tally dashboards and WhatsApp reminders. I also work in my family’s electrical products business, so I use what I build.',
  description:
    'Websites, Tally dashboards and WhatsApp automation that take manual work out of running a business. Freelance developer in Bengaluru.',
  phone: '+91 96860 50450',
  email: 'abbask.51tr@gmail.com',
  github: 'https://github.com/Abbaskt',
  linkedin: 'https://www.linkedin.com/in/abbas-travadi-8460b4194/',
};

export const whatsapp = (message = 'Hi Abbas, I saw your website. I want help with: ') =>
  `https://wa.me/${site.phone.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;

export const nav = [
  { href: '/#work', label: 'Work' },
  { href: '/#services', label: 'Services' },
  { href: '/#college', label: 'College' },
  { href: '/#about', label: 'About' },
];

export const services = [
  {
    name: 'Business websites',
    text: 'Product catalogues where a customer builds a list and sends you the enquiry on WhatsApp.',
    see: ['kt-electricals', 'republic-traders'],
  },
  {
    name: 'Tally dashboards',
    text: 'Sales, customer and payment insights from TallyPrime. Your data stays in your office.',
    see: ['tally-insights'],
  },
  {
    name: 'WhatsApp automation',
    text: 'Payment reminders, statements and invoices, sent straight from Tally.',
    see: ['tally-to-whatsapp'],
  },
  {
    name: 'Custom internal tools',
    text: 'Quotations, payment matching, and the other jobs your office repeats every day.',
    see: ['quote-builder', 'on-account-matcher'],
  },
];

/* TODO: check these four steps match how you work, and decide what to say about price and support terms. */
export const steps = [
  { name: 'Call', text: 'You tell me which job eats your time, and how you do it today.' },
  { name: 'Demo', text: 'I show you a working sample, so you can judge it before the full build.' },
  { name: 'Build', text: 'I build around the way your office already works, and you try it as it takes shape.' },
  { name: 'Support', text: 'I set it up on your computers, show your team how to use it, and fix what breaks.' },
];

export const skills = [
  'Python', 'Golang', 'PostgreSQL', 'JavaScript', 'React', 'Wix Headless', 'WhatsApp Cloud API', 'Cloudflare Workers', 'Web3',
];

export const internship = {
  role: 'Developer intern, e-Yantra',
  when: 'May to July 2020',
  text: 'Built applications for the eYFI-Mega board.',
};
