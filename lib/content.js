// @ts-nocheck
/* Site content: shown by the React components (and ERAS by the engine too). */
export const automations = [
  { t: 'WhatsApp automation', d: 'Auto-replies, broadcasts, catalogues, payments and follow-ups on the WhatsApp Business API.', e: 'A customer asks “Is this in stock?” and gets the answer plus a payment link.', v: 'bubbles' },
  { t: 'AI voice agents', d: 'Agents that take and make calls, answer questions and book appointments.', e: 'Someone calls at 9 PM. The agent answers and books them in for tomorrow.', v: 'wave' },
  { t: 'Lead capture and follow-up', d: 'Every lead from ads, forms and chat answered, scored and nurtured.', e: 'A lead from your Facebook ad gets a message in seconds, not the next day.', v: 'flow' },
  { t: 'Support chatbots', d: 'Website and app assistants trained on your own docs and policies.', e: '“What’s your return policy?” answered instantly from your own policy page.', v: 'typing' },
  { t: 'CRM and email automation', d: 'HubSpot, Zoho and Salesforce kept up to date, with sequences that send themselves.', e: 'Every chat becomes a contact in your CRM, with notes, without typing.', v: 'rows' },
  { t: 'Document processing', d: 'Invoices, forms and contracts read, checked and entered without typing.', e: 'A photo of an invoice becomes a row in your accounts sheet.', v: 'scan' },
  { t: 'Knowledge assistants', d: 'Private AI that answers your team from company files, with access control.', e: 'Staff ask “How many leave days do I have?” and get the answer from HR files.', v: 'nodes' },
  { t: 'Workflow automation', d: 'Custom flows across your apps, with approvals and a human in the loop.', e: 'New order, stock checked, invoice sent, team told. All on its own.', v: 'flow' }
];
export const services = [
  { t: 'AI automation and agents', d: 'WhatsApp, voice, chat and workflow automation built around how you work.', ic: 'bot', k: 'Intelligence', p: 'Work that runs itself' },
  { t: 'Generative AI and LLM apps', d: 'Copilots, assistants and RAG knowledge systems on your own data.', ic: 'sparkles', k: 'Intelligence', p: 'AI on your data' },
  { t: 'AI consulting and strategy', d: 'Find where AI pays off first, with a roadmap and cost estimate.', ic: 'brain-circuit', k: 'Intelligence', p: 'Start in the right place' },
  { t: 'Custom web and mobile apps', d: 'Platforms, dashboards and mobile apps, designed and engineered end to end.', ic: 'smartphone', k: 'Engineering', p: 'Built for your users' },
  { t: 'SaaS and MVP development', d: 'From idea to launched product: discovery, UX, build, release.', ic: 'rocket', k: 'Engineering', p: 'Idea to launch' },
  { t: 'API and system integration', d: 'Connect CRMs, ERPs, payment gateways and legacy tools into one flow.', ic: 'plug', k: 'Engineering', p: 'Everything connected' },
  { t: 'Cloud and DevOps', d: 'Architecture, CI/CD, monitoring and reliability on AWS, GCP or Azure.', ic: 'cloud', k: 'Engineering', p: 'Always up' },
  { t: 'UI/UX and product design', d: 'Research, flows and interfaces people understand on first use.', ic: 'pen-tool', k: 'Engineering', p: 'Clear by design' },
  { t: 'Support and maintenance', d: 'Monitoring, improvements and help long after launch.', ic: 'headset', k: 'All divisions', p: 'We stay with you' }
];
export const viz = {
  bubbles: '<div class="vz-b"><i></i><i></i><i></i></div>',
  wave: '<div class="vz-w">' + '<i></i>'.repeat(28) + '</div>',
  flow: '<div class="vz-f"><i></i><i></i><i></i><b></b></div>',
  typing: '<div class="vz-t"><span>Ask me anything</span><i></i><i></i><i></i></div>',
  rows: '<div class="vz-r"><i></i><i></i><i></i><i></i></div>',
  scan: '<div class="vz-s"><i></i><i></i><i></i><i></i><b></b></div>',
  nodes: '<div class="vz-n"><i></i><i></i><i></i><i></i><i></i></div>'
};
export const compare = [
  { ic: 'clock', t: 'A new lead messages you', b: 'Waits hours for a reply and often buys elsewhere.', a: 'Gets a helpful reply in seconds, day or night.', m: 'Customer waiting time', bv: 92, av: 4 },
  { ic: 'moon', t: 'Enquiries at night or on Sunday', b: 'Pile up until Monday morning.', a: 'Answered and booked while you sleep.', m: 'Enquiries left unanswered', bv: 74, av: 3 },
  { ic: 'keyboard', t: 'Entering orders and leads', b: 'Copied by hand into sheets, with typos.', a: 'Filled in automatically, the same way every time.', m: 'Manual typing for your team', bv: 86, av: 6 },
  { ic: 'repeat', t: 'Follow-ups and reminders', b: 'Forgotten when the team gets busy.', a: 'Sent on time to every customer.', m: 'Follow-ups forgotten', bv: 64, av: 2 }
];
export const who = [
  { ic: 'house', t: 'Real estate', c: ['Property enquiries', 'Site-visit booking', 'Follow-ups'], e: 'A buyer asks about a flat at 11 PM. The visit is booked by 11:01.' },
  { ic: 'stethoscope', t: 'Clinics and healthcare', c: ['Appointments', 'Reminders', 'Reports on WhatsApp'], e: 'Patients book and get reminders without calling the front desk.' },
  { ic: 'shopping-bag', t: 'Online stores', c: ['Order updates', 'Cart recovery', 'Returns'], e: '“Where is my order?” answered automatically, with tracking.' },
  { ic: 'graduation-cap', t: 'Education and coaching', c: ['Admission enquiries', 'Fee reminders', 'Class updates'], e: 'Parents get answers and fee reminders on WhatsApp.' },
  { ic: 'utensils', t: 'Restaurants and salons', c: ['Table and slot booking', 'Reviews', 'Offers'], e: 'Bookings fill themselves and happy guests are asked for a review.' },
  { ic: 'briefcase', t: 'B2B and agencies', c: ['Lead scoring', 'Quotes and proposals', 'CRM updates'], e: 'Every enquiry is scored and the hot ones go straight to sales.' }
];
export const marquee = ['AI automation', 'WhatsApp agents', 'Web apps', 'SaaS', 'Voice AI', 'Cloud', 'Integrations'];
export const tools = [['whatsapp', 'WhatsApp'], ['gmail', 'Gmail'], ['googlesheets', 'Google Sheets'], ['instagram', 'Instagram'], ['zoho', 'Zoho'], ['hubspot', 'HubSpot'], ['shopify', 'Shopify'], ['razorpay', 'Razorpay'], ['googlecalendar', 'Google Calendar'], ['facebook', 'Facebook'], ['googledrive', 'Google Drive'], ['woocommerce', 'WooCommerce']];
export const ERAS = [
  { s: 7, ic: 'cog', y: '1760s', w: '1760', n: 'Steam', t: 'Machines replaced muscle.' },
  { s: 6, ic: 'lightbulb', y: '1880s', w: '1880', n: 'Electricity', t: 'Power reached every street.' },
  { s: 13, ic: 'monitor', y: '1950s', w: '1950', n: 'Computers', t: 'Machines learned to calculate.' },
  { s: 14, ic: 'globe', y: '1990s', w: '1990', n: 'Internet', t: 'Every business got an address.' },
  { s: 15, ic: 'smartphone', y: '2007', w: '2007', n: 'Mobile', t: 'The world moved into our pockets.' },
  { s: 12, ic: 'bot', y: 'Now', w: 'NOW', n: 'Intelligence', t: 'Software that listens, decides and acts.' }
];
