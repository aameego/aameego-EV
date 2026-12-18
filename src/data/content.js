// Site copy and structured content for the aameego website.
export const ASSET_BASE = "/assets/aameego/"

export const SERVICES = [
  {
    id: "rentals",
    eyebrow: "Fleet rentals",
    title: "Electric-First Fleet Rentals for Quick Commerce",
    text: "Affordable, high-performance electric two-wheelers built for the pace of quick commerce and last-mile logistics.",
    image: "fleet-rental-scooter.webp",
    alt: "Side view of an electric rental scooter with a rear cargo box parked at a loading bay",
    caption: "Example rental vehicle",
    points: [
      {
        icon: "clock",
        title: "Flexible rental terms",
        text: "Choose daily, weekly or monthly rentals that fit your business model.",
      },
      {
        icon: "file",
        title: "Help with rental onboarding",
        text: "Minimal paperwork, quick approvals and fast deployment.",
      },
      {
        icon: "shield",
        title: "Vehicle and coverage details before rental",
        text: "Reliable, road-ready vehicles with comprehensive coverage.",
      },
    ],
  },
  {
    id: "swapping",
    eyebrow: "Battery swapping",
    title: "Battery Swapping Partnerships for Uninterrupted Deliveries",
    text: "Say goodbye to charging downtime. Through strategic collaborations with Sun Mobility and Indofast Energy, our riders enjoy seamless battery swapping for maximum efficiency and earnings.",
    image: "battery-swap-service.webp",
    alt: "Helmeted rider sliding a removable scooter battery into an open swap cabinet, with a delivery scooter parked behind",
    caption: "Battery swap demonstration",
    points: [
      {
        icon: "pin",
        title: "Station availability varies by area",
        text: "Continuous operations without delays.",
      },
      {
        icon: "route",
        title: "Vehicle and battery compatibility required",
        text: "Keep moving, keep delivering, keep earning.",
      },
    ],
  },
  {
    id: "support",
    eyebrow: "Rider support",
    title: "Full-Service Support: From Onboarding to Maintenance",
    text: "End-to-end support that keeps riders focused on deliveries, not downtime. From digital onboarding to 24/7 maintenance, we have every mile covered.",
    image: "rider-support-service.webp",
    alt: "A technician checks a delivery scooter’s front wheel while the rider stands beside it holding a helmet",
    caption: "Example maintenance check",
    points: [
      {
        icon: "idcard",
        title: "Rider onboarding",
        text: "Fast, secure registration and training.",
      },
      {
        icon: "cap",
        title: "Vehicle orientation and safety guidance",
        text: "Equip riders to meet quick commerce standards.",
      },
      {
        icon: "wrench",
        title: "Maintenance and support enquiries",
        text: "Immediate assistance to keep operations running smoothly.",
      },
    ],
  },
]

export const SWAP_STEPS = [
  ["01", "Check compatibility"],
  ["02", "Find a station"],
  ["03", "Exchange the battery"],
]

export const RIDER_FEATURES = [
  { icon: "users", title: "Rider onboarding" },
  { icon: "bolt", title: "Vehicle rental options" },
  { icon: "check", title: "Vehicle and safety guidance" },
  { icon: "pin", title: "Battery-swap guidance" },
]

export const FAQ = [
  {
    q: "How do I check vehicle availability?",
    a: "Share your city and whether you need a single vehicle or support for a fleet. The team can confirm the vehicles and rental periods available for your operation.",
  },
  {
    q: "How does the battery swapping system work?",
    a: "At a compatible station, you can exchange a depleted battery for a charged one. Check that the station supports your vehicle and has batteries available before setting out.",
  },
  {
    q: "What should I confirm before renting?",
    a: "Ask aameego which licence and identification documents you need, and what the vehicle’s insurance covers. Don’t attach identity documents or payment details to a general enquiry.",
  },
]

export const CONTACT = {
  phone: "+91 9220 711 107",
  tel: "+919220711107",
  marketing: "sales@karpragati.com",
  hr: "hr@karpragati.com",
  company: "Kar Pragati Technologies Private Limited",
  address: [
    "Floor 11th, M3M International Financial Centre",
    "Golf Course Extension Road, Badshahpur, Sector 66",
    "Gurugram, Haryana – 122002",
  ],
}

// Source: KarPragati's published Fleet Management page.
export const FLEET_SOURCE = 'https://karpragati.com/fleet'
export const FLEET_COUNTS = [
  ['500+', 'Electric two-wheelers'],
  ['20+', 'Passenger three-wheelers'],
  ['10+', 'Cargo three-wheelers'],
  ['1,000+', 'Riders in the Gurugram network'],
]
export const FLEET_HUBS = [
  { name: 'Badshapur hub', area: 'Sector 69, Gurugram', map: 'https://maps.app.goo.gl/ztMoENH8H479wpd79?g_st=aw' },
  { name: 'Wazirabad hub', area: 'Sector 52, Gurugram', map: 'https://share.google/qV3nzxPkUGOMDrBYu' },
]
const RIDER_VISUAL = {
  image: 'rider-app-preview.svg',
  imageAlt: 'Rider app mockup showing the assigned vehicle, current rental, payments, documents and support',
  imageCaption: 'Rider app preview with sample data.',
}
const SUPERVISOR_VISUAL = {
  image: 'supervisor-app-preview.svg',
  imageAlt: 'Supervisor app mockup showing a hub team, field performance and open tasks',
  imageCaption: 'Supervisor app preview with sample data.',
}
const ADMIN_VISUAL = {
  image: 'kp-fleet-dashboard.webp',
  imageAlt: 'KarPragati’s fleet dashboard with hub selections, vehicle status and rider activity',
  imageCaption: 'KarPragati fleet dashboard. The data shown is not live.',
}

export const FLEET_ROLES = [
  {
    id: 'rider', name: 'Rider', icon: 'bolt', label: 'aameego Riders App', title: 'Manage your assigned vehicle',
    summary: 'See your assigned vehicle, track your rental, and get help from one app.',
    tools: ['Vehicle assignment and rental period', 'In-app payments and billing', 'Documents and support requests'],
    ...RIDER_VISUAL,
    intent: 'Rider rentals',
  },
  {
    id: 'supervisor', name: 'Supervisor', icon: 'users', label: 'Supervisor App', title: 'Coordinate teams in the field',
    summary: 'Get an overview of riders, follow field performance, and keep track of tasks without relying on a separate call for every update.',
    tools: ['Team visibility', 'Performance tracking', 'Task management'],
    ...SUPERVISOR_VISUAL,
    intent: 'Supervisor app',
  },
  {
    id: 'admin', name: 'Admin', icon: 'route', label: 'Fleet control centre', title: 'Oversee vehicles, hubs, and access',
    summary: 'The fleet dashboard brings together vehicle and rider activity, assignments, maintenance, hub views, and permission management.',
    tools: ['Fleet visibility', 'Hub operations', 'Access management'],
    ...ADMIN_VISUAL,
    intent: 'Fleet admin',
  },
]

export const CASE_STUDIES = [
  {
    id: 'smeedex', name: 'Building a connected logistics ecosystem', clientName: 'Smeedex Technologies Pvt. Ltd.',
    sector: 'Logistics & delivery',
    summary: 'A custom website, rider app, integrated vehicle and fleet management system, and tracking solution built to connect logistics operations.',
    image: 'kp-fleet-dashboard.webp',
    imageAlt: 'KarPragati’s fleet dashboard with hub selections, vehicle status and rider activity',
    imageCaption: 'KarPragati fleet management interface. Not live data.',
    meta: [['Industry', 'Logistics & delivery'], ['Solution', 'Integrated logistics'], ['Status', 'Built'], ['Components', '4 connected systems'], ['Platform', 'Web · Mobile · Fleet']],
    client: 'Smeedex Technologies Private Limited operates in the logistics and delivery space, where customer interactions, rider activities and vehicle management need to work together.',
    challengeTitle: 'Connecting customer, rider and fleet operations',
    challenge: 'The project focused on connecting the customer-facing website with rider workflows, fleet operations and tracking capabilities. The objective was to establish a coordinated digital environment for logistics operations.',
    goals: ['Simplify digital customer interactions.', 'Connect rider, fleet and tracking workflows.', 'Create a scalable foundation for future logistics growth.'],
    approachTitle: 'From requirements to connected logistics',
    approach: 'KarPragati combined custom development with integration of its existing vehicle and fleet management system. The solution brought customer-facing functionality, rider tools and operational tracking together, aligning each component with the logistics use case.',
    steps: [
      { title: 'Discover', text: 'Map customer, rider and fleet management requirements.' },
      { title: 'Design', text: 'Define website, rider app and tracking workflows.' },
      { title: 'Develop', text: 'Build the custom website, rider app and tracking system.' },
      { title: 'Integrate', text: 'Connect KarPragati’s vehicle and fleet management system.' },
      { title: 'Align', text: 'Bring customer-facing and operational components into a connected solution.' },
    ],
    deliveryTitle: 'Connected logistics',
    delivered: [
      { title: 'Custom website', text: 'Customer-facing digital experience.', icon: 'screen' },
      { title: 'Rider app', text: 'Digital rider workflows.', icon: 'mobile' },
      { title: 'Fleet management', text: 'Integrated vehicle management.', icon: 'bolt' },
      { title: 'Tracking system', text: 'Delivery tracking capability.', icon: 'pin' },
    ],
    outcomeTitle: 'A foundation for connected logistics workflows and digital rider enablement',
    results: [['Accessible', 'Digital customer access'], ['Connected', 'Rider and fleet operations'], ['Structured', 'Tracking and operational workflows'], ['Scalable', 'Foundation for logistics growth']],
    note: 'The connected logistics solution has been built and delivered. The published case study does not report measured performance gains.',
  },
  {
    id: 'aameego-rider-app', name: 'aameego Riders App', clientName: 'aameego · KarPragati', sector: 'Electric mobility', product: true,
    summary: 'A custom mobile app built for aameego’s EV riders to manage assigned vehicles, rentals, payments, documents and support.',
    ...RIDER_VISUAL,
    meta: [['Product', 'aameego'], ['Scope', 'Custom app development'], ['Platform', 'Mobile app'], ['Users', 'Riders']],
    client: 'KarPragati’s aameego fleet serves business mobility in Gurugram with electric two-wheelers and passenger and cargo three-wheelers. The app brings everyday rental and support tasks together for the Gurugram rider network.',
    role: 'KarPragati designed and developed the custom Rider App, implementing the workflows riders use to manage their EV rentals and get support.',
    challengeTitle: 'One place for everyday rider tasks',
    challenge: 'Riders need to check their assigned vehicle, see how long their rental runs and what it costs, and have a straightforward way to pay or ask for help.',
    goals: ['Show the details of the vehicle assigned to each rider.', 'Make rental periods, charges and payments easy to find.', 'Bring document management and support requests into the same app.'],
    approachTitle: 'Building around the rental journey',
    approach: 'KarPragati mapped the steps riders take before, during and after using a fleet vehicle, then built them into a single mobile app. Riders can go from checking their vehicle and rental details to making a payment or requesting help.',
    steps: [
      { title: 'Discover', text: 'Identify the tasks riders need to complete for vehicles, rentals, payments, documents and support.' },
      { title: 'Define', text: 'Specify what riders need to see and do at each stage of a rental.' },
      { title: 'Design', text: 'Organize vehicle, rental and support tasks around the rider’s day.' },
      { title: 'Develop', text: 'Implement vehicle assignments, rental details, payments, documents and support requests in the app.' },
    ],
    deliveryTitle: 'A mobile app for day-to-day rentals',
    delivered: [
      { title: 'Assigned vehicle details', text: 'See the vehicle allocated to the rider.', icon: 'bolt' },
      { title: 'Rental management', text: 'Track the rental period and the charges that apply.', icon: 'route' },
      { title: 'Payments & billing', text: 'Make rental payments in the app.', icon: 'mobile' },
      { title: 'Support & documents', text: 'Raise support requests and manage documents.', icon: 'wrench' },
    ],
    outcomeTitle: 'One mobile experience for day-to-day fleet tasks',
    results: [['Vehicle', 'Assignment details in one place'], ['Rental', 'Period, charges and payments together'], ['Support', 'A clear route to documents and help']],
    note: 'Payments and document management are app features. This website does not accept payments or documents.',
  },
  {
    id: 'aameego-supervisor-app', name: 'aameego Supervisor App', clientName: 'aameego · KarPragati', sector: 'Electric mobility', product: true,
    summary: 'A custom mobile app built for aameego’s field supervisors to oversee rider teams, review performance and manage tasks.',
    ...SUPERVISOR_VISUAL,
    meta: [['Product', 'aameego'], ['Scope', 'Custom app development'], ['Platform', 'Mobile app'], ['Users', 'On-ground supervisors']],
    client: 'aameego connects vehicles, riders and hub support across Gurugram, including hubs at Badshapur and Wazirabad. The Supervisor App gives field teams a mobile workspace for coordinating day-to-day rider operations.',
    role: 'KarPragati designed and developed the custom Supervisor App, building the mobile dashboard and the workflows behind team oversight, performance review and task management.',
    challengeTitle: 'Coordinate field work without repeated calls',
    challenge: 'Supervisors need to see their teams, review performance and follow up on tasks without relying on separate phone calls for every update.',
    goals: ['Give supervisors a clear view of their teams.', 'Make team performance easy to review.', 'Bring task management into the daily supervisor workflow.'],
    approachTitle: 'A focused view of field operations',
    approach: 'KarPragati organized the app around three daily activities: checking the team, reviewing performance and following up on work. Dashboard design iterations informed how those workflows were implemented in the mobile app.',
    steps: [
      { title: 'Discover', text: 'Identify the day-to-day needs of on-ground supervisors.' },
      { title: 'Define', text: 'Specify what supervisors need to see and manage across their teams.' },
      { title: 'Design', text: 'Refine the dashboard so team, performance and task views are easy to reach.' },
      { title: 'Develop', text: 'Build the mobile dashboard and implement the team, performance and task workflows.' },
    ],
    deliveryTitle: 'A mobile app for field coordination',
    delivered: [
      { title: 'Team visibility', text: 'A supervisor-facing view of the team.', icon: 'users' },
      { title: 'Performance tracking', text: 'A dedicated area for reviewing team performance.', icon: 'route' },
      { title: 'Task management', text: 'One place to manage operational tasks.', icon: 'check' },
      { title: 'Supervisor dashboard', text: 'Access team, performance and task tools from one mobile workspace.', icon: 'mobile' },
    ],
    outcomeTitle: 'One mobile workspace for day-to-day field operations',
    results: [['Teams', 'Rider oversight in one view'], ['Performance', 'A dedicated review workflow'], ['Tasks', 'Operational follow-up in the app']],
    note: 'The screen shown is a product preview, not a live supervisor account.',
  },
  {
    id: 'aameego-fleet-control-centre', name: 'aameego EV Fleet Control Centre', clientName: 'aameego · KarPragati', sector: 'Electric mobility', product: true,
    summary: 'A custom fleet management platform built for aameego’s EV operations, with one admin workspace for deployed vehicles, rider allocation and battery status.',
    ...ADMIN_VISUAL,
    meta: [['Product', 'aameego'], ['Scope', 'Custom platform development'], ['Platform', 'Web admin dashboard'], ['Users', 'Fleet operations teams']],
    client: 'aameego operates electric two-wheelers and passenger and cargo three-wheelers, with hubs at Badshapur and Wazirabad in Gurugram. The control centre gives fleet teams a shared admin view across vehicles and riders.',
    role: 'KarPragati designed and developed the custom EV Fleet Control Centre, implementing the admin workflows for fleet visibility, rider allocation, and vehicle and battery oversight.',
    challengeTitle: 'See the fleet without piecing together updates',
    challenge: 'Teams need to see deployed vehicles, rider allocation, vehicle status and battery information together across three vehicle categories and a large rider network.',
    goals: ['Bring deployed vehicle visibility into one dashboard.', 'Give teams oversight of rider allocation and field performance.', 'Show vehicle and battery status for daily decisions.'],
    approachTitle: 'One connected operational view',
    approach: 'KarPragati built the control centre around the decisions fleet teams make every day: which vehicles are deployed, who is assigned to them, and what their vehicle and battery status shows. The platform brings those views together so teams can review them in context.',
    steps: [
      { title: 'Discover', text: 'Use the operating context of three vehicle categories, two hubs and a network of 1,000+ Gurugram riders.' },
      { title: 'Define', text: 'Specify the fleet, rider and vehicle status information teams need for daily decisions.' },
      { title: 'Design', text: 'Structure the admin workspace around fleet deployment, rider oversight and vehicle status.' },
      { title: 'Develop', text: 'Build the web dashboard and implement the views for deployed vehicles, rider allocation and battery status.' },
    ],
    deliveryTitle: 'A custom admin platform for EV fleet operations',
    delivered: [
      { title: 'Fleet visibility', text: 'See deployed vehicles together in one operational view.', icon: 'bolt' },
      { title: 'Rider oversight', text: 'Review rider allocation and field performance.', icon: 'users' },
      { title: 'Vehicle and battery status', text: 'See vehicle and battery information for daily decisions.', icon: 'battery' },
      { title: 'Control centre dashboard', text: 'Bring these three areas together in one admin workspace.', icon: 'screen' },
    ],
    outcomeTitle: 'Fleet operations in one view',
    results: [['Fleet', 'Visibility across deployed vehicles'], ['Riders', 'Allocation and field performance together'], ['Vehicles', 'Vehicle and battery status in context']],
    note: 'The dashboard image is a product preview; it does not show live fleet data.',
  },
]
