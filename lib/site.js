/* All the words and contact details live here, so copy edits never touch a component. */
export const phone = { label: '(609) 475-5503', tel: 'tel:+16094755503', sms: 'sms:+16094755503' };
/* The first address is the main one: it also shows in the contact section. Both show in the footer. */
export const emails = ['emmihisservices@gmail.com', 'etihad.pm@gmail.com'];
export const office = {
  lines: ['2400 Whitehorse Mercerville Road', 'Suite B', 'Hamilton Township, NJ 08619'],
  map: 'https://www.google.com/maps/search/?api=1&query=2400+Whitehorse+Mercerville+Road%2C+Hamilton+Township%2C+NJ+08619',
};

/* The three ways into the contact form. Each one asks its own question. */
export const topics = [
  { id: 'dispatch', label: 'Dispatch my truck', ask: 'Where do you like to run?', hint: 'Southeast mostly, home on weekends' },
  { id: 'question', label: 'Ask a question', ask: 'What would you like to know?', hint: 'How does factoring work with you?' },
  { id: 'feedback', label: 'Give feedback', ask: 'How are we doing?', hint: 'What went well, and what should we fix?' },
];

export const nav = [['What we do', '#desk'], ['Route planning', '#week'], ['Trucks', '#equipment'], ['Getting started', '#start'], ['Questions', '#questions']];

/* The live desk in the hero. Each step can add a text message to the phone. */
export const runs = [
  { tab: 'Dry van', lane: 'Atlanta to Dallas', steps: [
    ['Truck empty in Atlanta', 'Wants to be home by Friday', ['you', 'Empty at 2. Anything heading west?']],
    ['Load found', '780 miles, picks up tomorrow 8 am'],
    ['Broker checked', 'Pays in 24 days on average'],
    ['Rate pushed up', 'Opened at $1,800, now $2,050', ['us', 'Dallas, 780 miles, $2,050. Picks up 8 am, 12 miles from you.']],
    ['You approved it', 'Nothing is booked before this', ['you', 'Take it.']],
    ['Booked', 'Rate confirmation signed and sent', ['us', 'Booked. Address and pickup number coming now.']] ] },
  { tab: 'Reefer', lane: 'Fresno to Phoenix', steps: [
    ['Truck empty in Fresno', 'Washed out, set to 34°F', ['you', 'Washed out and ready.']],
    ['Load found', '590 miles of produce, ready tonight'],
    ['Broker checked', 'Pays in 31 days on average'],
    ['Rate pushed up', 'Opened at $1,700, now $1,900', ['us', 'Produce to Phoenix, $1,900. Loads at 7 tonight. Good?']],
    ['You asked first', 'Lumper fee confirmed as covered', ['you', 'Who pays the lumper?']],
    ['Booked', 'Fee written into the rate confirmation', ['us', 'They do, it’s in writing. You’re booked.']] ] },
  { tab: 'Flatbed', lane: 'Houston to Tulsa', steps: [
    ['Truck empty in Houston', 'Tarps on board', ['you', 'Got tarps, rather not use them.']],
    ['Load found', '500 miles of steel pipe'],
    ['Broker checked', 'Slow payer, 71 days on average'],
    ['We passed on it', 'Good rate, bad broker', ['us', 'Skipped one, that broker pays late. Found better.']],
    ['Second load found', '490 miles, no tarps, $1,640', ['us', 'Tulsa, no tarps, $1,640. Pays in 27 days.']],
    ['Booked', 'You approved, we signed', ['you', 'That’s the one.']] ] },
];

export const desk = [
  { title: 'We push the rate', text: 'The first number a broker says is rarely the last one they’ll pay. We counter with the miles, the market and your minimum in front of us.', points: ['Your lowest rate is our starting line', 'Detention and extra stops raised up front', 'You see the final number before we agree'] },
  { title: 'We check who’s paying', text: 'A great rate means nothing if the check never comes. We look at a broker’s credit and payment history before we bring you the load.', points: ['Credit looked up on every new broker', 'Slow payers flagged or skipped', 'Rate confirmation read line by line'] },
  { title: 'We fill in the forms', text: 'Every new broker wants the same packet again. Send us your documents once and we complete it each time.', points: ['Carrier packets done for you', 'Insurance certificates requested', 'No good load lost to paperwork'] },
  { title: 'We get it ready to bill', text: 'Rate confirmation, bill of lading, proof of delivery. We keep each load’s papers together so the invoice can go out.', points: ['Proof of delivery chased', 'Papers matched to each load', 'Invoice ready to send or factor'] },
];

/* lon, lat for each stop. Loaded and empty miles are for the leg that ends there. */
export const week = [
  { day: 'Monday', from: 'Atlanta', to: 'Dallas', at: [-96.8, 32.8], loaded: 780, empty: 12, pay: 2050 },
  { day: 'Wednesday', from: 'Dallas', to: 'Denver', at: [-104.99, 39.74], loaded: 795, empty: 24, pay: 1980 },
  { day: 'Thursday', from: 'Denver', to: 'Chicago', at: [-87.75, 41.75], loaded: 1005, empty: 31, pay: 2310 },
  { day: 'Saturday', from: 'Chicago', to: 'Atlanta', at: [-84.39, 33.75], loaded: 715, empty: 18, pay: 1720 },
];
export const home = [-84.39, 33.75];

export const equipment = [
  ['van', 'Dry van', 'Palletized and boxed freight. The everyday work of the load board.'],
  ['reefer', 'Reefer', 'Produce, meat, dairy and anything else that has to stay cold.'],
  ['flat', 'Flatbed', 'Lumber, steel, pipe and machinery. We ask about tarps first.'],
  ['hotshot', 'Hotshot', 'Smaller, urgent loads on a pickup and gooseneck.'],
  ['box', 'Box truck', 'Shorter runs, partial loads and local deliveries.'],
  ['power', 'Power only', 'You bring the tractor. The trailer is already waiting.'],
];

export const steps = [
  ['Call or text us', 'Tell us what you drive and where you like to run. It’s a conversation, not a sales pitch.'],
  ['Send your papers', 'Your operating authority, W-9 and insurance certificate. We build your carrier packet from those.'],
  ['Set your rules', 'Your lowest rate, the states you won’t touch and when you want to be home.'],
  ['Start getting loads', 'We send you loads that fit. You say yes or no, and we book the ones you want.'],
];

export const questions = [
  ['When can I reach you?', 'Any time. The desk is open 24/7, nights, weekends and holidays included. Call or text (609) 475-5503 and tell us what’s going on.'],
  ['Which trucks do you dispatch?', 'Dry vans, reefers, flatbeds, hotshots, box trucks and power only. If you drive something else, like a cargo van, ask us before you count yourself out.'],
  ['What does a truck dispatcher do?', 'A dispatcher works for the carrier. We look for loads that suit your truck, negotiate with the broker, send the paperwork and stay in touch while you’re rolling. You run the truck, we run the desk.'],
  ['Are you a freight broker?', 'No. A broker sits between the shipper and the carrier. A dispatcher works on your side of the call, under your authority and with your approval.'],
  ['Do I need my own authority?', 'Yes, loads are booked under your own operating authority. If you’re leased on to another carrier, check with them first, then call us and we’ll talk it through.'],
  ['Can I turn down a load?', 'Always. Nothing gets booked until you’ve seen the rate, the miles and the broker and said yes.'],
  ['What does it cost?', 'It depends on your equipment and how much you want us to handle. Call us and we’ll give you the price before you agree to anything.'],
];
