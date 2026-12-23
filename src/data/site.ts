/**
 * All editable business details live here and in tracks.ts / batches.ts.
 * Everything marked SAMPLE is dummy data for v1 and must be confirmed.
 */
export const site = {
  name: 'PBR Global',
  tagline: 'Empowering minds for a global future',
  domain: 'pbroverseaseducation.com',
  // From the PBR Global poster. Digits only, with country code.
  whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER || '919885397338',
  whatsappDisplay: '+91 98853 97338',
  // SAMPLE: replace with the real channel invite link.
  channelUrl: import.meta.env.VITE_WHATSAPP_CHANNEL_URL || '',
}

export const masterclass = {
  id: 'masterclass',
  name: '1-hour tech careers masterclass',
  price: 49,
  // SAMPLE date and time
  dateLabel: 'Sunday 3 January',
  timeLabel: '11:00 AM IST',
  startUtc: '20270103T053000Z',
  endUtc: '20270103T063000Z',
  venue: 'Live online',
}

/** SAMPLE agenda. Minutes must add up to 60: the bar on the page is drawn from them. */
export const agenda = [
  { minutes: 10, title: 'How tech teams work', text: 'Who does what, and which roles never touch code.' },
  { minutes: 25, title: 'Seven careers, explained', text: 'A normal working day in each track, in plain language.' },
  { minutes: 15, title: 'Find your fit', text: 'Match your degree, strengths and time to a track.' },
  { minutes: 10, title: 'Your questions', text: 'Ask the trainer anything before you decide.' },
]

export const faqs = [
  {
    q: 'I have never written code. Can I join?',
    a: 'Yes. The masterclass assumes no technical knowledge, and two of the seven tracks need no coding at all.',
  },
  {
    q: 'What do I get for ₹49?',
    a: 'A seat in the live 1-hour masterclass and the link to our WhatsApp channel, where we share the joining link and reminders. Track batches are separate and have their own fee.',
  },
  {
    q: 'Do I have to join a batch afterwards?',
    a: 'No. The masterclass is there to help you decide. If a track suits you, you can pay for a batch. If not, you owe nothing more.',
  },
  {
    q: 'How do I get the class link?',
    a: 'After payment we send a WhatsApp message to the number you entered. Tap the link in it to join the channel. The class link is posted there before we start.',
  },
  {
    q: 'Do you guarantee a job?',
    a: 'No, and be careful with anyone who does. We teach the skills and help you build projects you can show. Hiring decisions are made by employers.',
  },
  {
    q: 'What do I need to attend?',
    a: 'A phone and a steady internet connection are enough for the masterclass. For most track batches you will need a laptop.',
  },
]
