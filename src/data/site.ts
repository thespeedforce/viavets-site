/**
 * Public site copy for Veteran Impact Alliance.
 * Wording follows the November 2026 master brand packet (v2), updated in
 * December 2026 at the founder’s direction to present VIA as a comprehensive
 * partner for every facet of post operations, with grant writing and revenue
 * as part of that work, and to empower officers in their roles (not a training frame).
 *
 * Do not add statistics, partners, testimonials, team members, addresses,
 * phone numbers, prices, or tax-exempt claims. Search this file for TODO.
 */

export const siteUrl = "https://viavets.org";
export const siteName = "Veteran Impact Alliance";
export const shortName = "VIA";
export const positioning = "We serve those who serve veterans.";
export const motto = ["Empower", "Fund", "Support"] as const;

/**
 * TODO: Form delivery.
 * "netlify" marks the forms for Netlify Forms. Submissions show up in the
 * Netlify site dashboard after deploy. No id is required in this file.
 * "formspree" posts to formEndpoint. Replace YOUR_FORM_ID before using it.
 * Vercel does not process Netlify Forms. Use "formspree" there.
 */
export const formMode = "netlify" as "netlify" | "formspree";

/** TODO: replace YOUR_FORM_ID when formMode is "formspree". This placeholder does not deliver mail. */
export const formEndpoint = "https://formspree.io/f/YOUR_FORM_ID";

export const netlifyForms = formMode === "netlify";

/**
 * Post Financial Snapshot uploads.
 * File fields are shown only when formMode is "formspree" and formEndpoint
 * is a real Formspree URL. A placeholder endpoint is not a secure upload path.
 * On Vercel, set formMode to "formspree" and replace YOUR_FORM_ID.
 * TODO: that Formspree URL is the single endpoint for this form.
 */
export const financialSnapshotUploads =
  formMode === "formspree" && !formEndpoint.includes("YOUR_FORM_ID");

/**
 * Donations stay off until VIA is incorporated, registered with the Florida
 * Department of Agriculture and Consumer Services for charitable solicitation
 * (Chapter 496), and counsel confirms VIA may ask for gifts.
 * TODO: set this to true only after those conditions are met.
 */
export const donationsEnabled = false;

/**
 * TODO: when donationsEnabled is true, set this to a Stripe Payment Link,
 * Givebutter campaign, Zeffy form, or PayPal donation link.
 * Leave it empty until that link exists. Do not invent one.
 */
export const donationUrl = "";

/**
 * TODO: paste the disclosure required by Fla. Stat. 496.411.
 * Do not draft or invent this statement.
 */
export const solicitationDisclosure = "";

/**
 * TODO: Florida charitable-solicitation registration number from FDACS.
 * Do not invent a number.
 */
export const solicitationRegistration = "";

export const logo = {
  src: "/brand/via-logo.jpg",
  width: 1200,
  height: 600,
  alt: "Veteran Impact Alliance logo. Large letters V, I, and A, with a white star on the olive I, the full name, and the motto Empower, Fund, Support.",
};

export const nav = [
  { href: "/about", label: "About", cta: false },
  { href: "/divisions", label: "Divisions", cta: false },
  { href: "/programs", label: "Programs", cta: false },
  { href: "/get-involved", label: "Get involved", cta: false },
  { href: "/contact", label: "Contact", cta: false },
  { href: "/for-posts", label: "Request a consultation", cta: true },
] as const;

export const consultationAreas = [
  { name: "Leadership", text: "Officers, committees, meetings, and how to get the most out of each position." },
  { name: "Membership", text: "Who belongs, how members stay involved, and how new members are welcomed." },
  { name: "Finances", text: "How money is tracked, what is restricted, and how the post can pursue grants and other revenue." },
  { name: "Facilities", text: "Safety, access, and how the building can support the post’s work for veterans." },
  { name: "Operations", text: "The routines, volunteers, and records that keep the post running, and where a modern update would help." },
  { name: "Programs", text: "What the post already does for veterans, and what it wants to grow." },
  { name: "Community presence", text: "How the town sees the post, and who it is ready to reach." },
] as const;

export const officerRoles = [
  {
    name: "Adjutants",
    text: "Marketing and communicating well with members.",
  },
  {
    name: "Quartermasters",
    text: "Streamlining the post’s financials and optimizing everyday financial processes.",
  },
  {
    name: "Commanders, Senior Vice Commanders, and Junior Vice Commanders",
    text: "Communicating with members and being the face of the post.",
  },
  {
    name: "House Committee Chairs",
    text: "Excelling at building improvements and working effectively with canteen managers.",
  },
  {
    name: "Canteen Managers",
    text: "Pricing products, understanding profit margins, managing inventory, running a POS system, leading people, creating menus, and engaging members and customers so attendance grows.",
  },
] as const;

export const postAssets = [
  {
    name: "Location",
    text: "Help seeing what the post’s location makes possible, and how to put that to work for members and the community.",
  },
  {
    name: "Building size",
    text: "Help making fuller use of the building—its rooms, hall, and capacity—for events, rentals, and post life.",
  },
  {
    name: "Bingo and raffles",
    text: "Help running bingo, raffles, and similar activities well and within the rules that apply to the post. Those activities are regulated. This site does not set out those rules, and VIA does not replace the officers’ responsibility to follow them.",
  },
  {
    name: "Advertising",
    text: "Help getting the word out so more members and neighbors know what the post offers.",
  },
] as const;

export const homeHero = {
  title: "A comprehensive partner for every facet of post operations.",
  lede: "VIA works alongside the officers of a post or chapter. It is built to help with the whole operation: officer roles and leadership, finances and bookkeeping, canteen and facility operations, membership and communication, revenue and asset use, grants and funding, and technology. A consultation looks at the post as a whole. You leave with written findings and a practical roadmap.",
};

export const postsHero = {
  title: "Support for every part of your post.",
  lede: "VIA works alongside your officers on the whole operation. Grants and revenue are a core part of that work: together you can find grants, write and submit applications, and develop revenue through events, hall rentals, sponsorships, fundraising, and making more of the post’s assets. A consultation gives the post a written picture and a practical path. Officers can also send a Post Financial Snapshot so VIA knows where to spend the time.",
};

export const howViaHelps = [
  {
    name: "Officer roles and leadership",
    text: "Tools and resources that strengthen officers in the chairs they already hold, and help the leadership team work better together.",
    href: "#roles",
    linkLabel: "Support for every role",
  },
  {
    name: "Finances and bookkeeping",
    text: "Help streamlining how the post tracks money, keeps the books, and runs everyday financial processes, with officers in control of every dollar.",
    href: "/divisions/solutions",
    linkLabel: "About VIA Solutions",
  },
  {
    name: "Canteen and facility operations",
    text: "Help with canteen operations—pricing, inventory, and service—and with making the building work well for the post.",
    href: "#roles",
    linkLabel: "Canteen and house committee roles",
  },
  {
    name: "Membership and communication",
    text: "Help reaching members, welcoming new ones, and communicating clearly as the face of the post.",
    href: "#roles",
    linkLabel: "Support for every role",
  },
  {
    name: "Revenue and asset use",
    text: "Help getting more from what the post already has: its location, building, advertising, and activities such as bingo and raffles, run well and within the rules.",
    href: "#assets",
    linkLabel: "Make the most of your post’s assets",
  },
  {
    name: "Grants and funding",
    text: "Help finding grants that fit the post’s work, and writing and submitting applications alongside the officers. No funding is promised.",
    href: "#grants",
    linkLabel: "Grants and funding",
  },
  {
    name: "Technology",
    text: "Help with websites, communications, and everyday digital tools the post controls.",
    href: "/divisions/digital",
    linkLabel: "About VIA Digital",
  },
] as const;

export const mission =
  "Strengthen veteran-serving organizations by empowering officers in their roles, helping posts write grants and generate revenue, and providing operational resources and strategic partnerships.";

export const vision =
  "A thriving national network of veteran organizations with the resources, knowledge and infrastructure to serve future generations.";

export const aboutLead =
  "Veteran Impact Alliance is being developed to strengthen the organizations that serve America’s veterans. VIA works alongside post officers—never in their place—to help them write grants, generate revenue, and use tools and resources that make each position stronger. The aim is practical support so posts can serve veterans even more effectively.";

export const promise =
  "We work alongside existing organizations, respecting their independence while helping them access practical tools, expertise and partnerships. VIA is a support partner, not a competing membership organization. It does not replace officers or take over a post.";

export const values = [
  { name: "Service before self", text: "The organizations already in the community come first." },
  { name: "Integrity", text: "Say what is true about status, funding, and what VIA can actually do." },
  { name: "Accountability", text: "Written plans, clear scopes, and room to measure what changed." },
  { name: "Collaboration", text: "Work with posts and chapters, not around them." },
  { name: "Measurable impact", text: "Track completions, practices adopted, and milestones finished." },
  { name: "Respect for autonomy", text: "Local officers keep their authority. VIA does not override bylaws." },
] as const;

export const audiences = [
  "VFW posts",
  "American Legion posts",
  "AMVETS chapters",
  "Independent veteran nonprofits",
  "State departments and national organizations",
] as const;

export const founder = {
  name: "Jake Whetstone",
  role: "Founder",
  summary:
    "Jake Whetstone is the founder of Veteran Impact Alliance, which is in formation. He is a former Army combat medic who served with 2-22 Infantry, 1st Brigade Combat Team, 10th Mountain Division. He is Assistant Quartermaster of Blue Angels VFW Post 706 in Pensacola, Florida, and legislative representative for VFW District 1 (Florida).",
  detail:
    "He is building VIA for the posts and chapters that already serve veterans: empowering officers in their roles, helping them write grants and generate revenue, and offering practical tools so the leadership team can work better together. VIA is not another membership group competing with them.",
};

export type Division = {
  slug: string;
  name: string;
  pillar: "Empower" | "Fund" | "Support";
  summary: string;
  intent: string;
  sections: { heading: string; paragraphs: string[] }[];
};

export const divisions: Division[] = [
  {
    slug: "academy",
    name: "VIA Academy",
    pillar: "Empower",
    summary: "Tools and resources that strengthen officers in their roles and help them work better together.",
    intent: "Empower officers, get the most out of each position, and give posts practical resources they can use as a team.",
    sections: [
      {
        heading: "What the Academy is for",
        paragraphs: [
          "VIA Academy is the division that strengthens volunteer leaders and officers in the roles they already hold. It is being designed to give them practical tools and resources, help them work better together, and get the most out of each position.",
          "Planned topics include role-based onboarding, board and committee responsibilities, meeting procedures, financial stewardship, ethics, and succession planning. Material would be adapted to each organization’s own rules. VIA works alongside officers and does not replace them.",
        ],
      },
      {
        heading: "How it would be delivered",
        paragraphs: [
          "Resources officers can use at the post, together or at their own pace: working sessions, practical templates, checklists, and optional follow-up with the leadership team. Recorded modules and department-level sessions are part of the same model.",
        ],
      },
      {
        heading: "What a post would leave with",
        paragraphs: [
          "A guide for each officer role, a plan for strengthening the leadership team, practical templates, and internal certificates of completion. Optional follow-up with the officers is part of the design.",
          "Academy certificates would be issued by VIA. They are not an external accreditation, and VIA will not describe them as one.",
        ],
      },
    ],
  },
  {
    slug: "funding",
    name: "VIA Funding",
    pillar: "Fund",
    summary: "Help finding grants, writing and submitting applications, and building revenue.",
    intent: "Work alongside posts to pursue grants and develop revenue through events, rentals, sponsorships, and fundraising.",
    sections: [
      {
        heading: "What Funding would do",
        paragraphs: [
          "VIA Funding helps posts find grants, write and submit applications alongside the officers, and develop ways to generate revenue—including events, hall rentals, sponsorships, and fundraising.",
          "The post stays in control of every submission and every dollar. Revenue work also includes helping the post make more of what it already has—its location, building, advertising, and activities such as bingo and raffles, run well and within the rules. This is not a promise that a grant or a new revenue stream will follow.",
        ],
      },
      {
        heading: "Deliverables",
        paragraphs: [
          "A list of grant opportunities that fit the post, a funding calendar, a project budget, a case for support, an application package, and a reporting checklist. Related work includes campaign plans, sponsor prospect lists, and practical revenue ideas such as events, hall rentals, and fundraising.",
        ],
      },
      {
        heading: "How the work would be priced and bounded",
        paragraphs: [
          "No guaranteed awards. Clients would approve submissions and retain control of funds. VIA’s standard is transparent fixed or scoped fees, not a percentage of any grant. Funder restrictions would be respected, and conflicts disclosed.",
          "Approved rates have not been set. Illustrative figures from planning documents are not published here.",
        ],
      },
    ],
  },
  {
    slug: "solutions",
    name: "VIA Solutions",
    pillar: "Support",
    summary: "Operational consulting and nonprofit management that leaves local authority in place.",
    intent: "Provide practical operational assistance while respecting local autonomy.",
    sections: [
      {
        heading: "What Solutions would do",
        paragraphs: [
          "VIA Solutions is hands-on organizational support: assessments, strategic planning, standard operating procedures, financial controls, volunteer management, membership growth, and facility planning.",
          "An assessment would look at governance, volunteer workflows, financial reporting, facilities, membership, and revenue, then produce a prioritized improvement roadmap.",
        ],
      },
      {
        heading: "Deliverables",
        paragraphs: [
          "A roadmap, operating procedures, a simple dashboard, budget templates, and implementation support. Ongoing advisory, where offered, would mean leadership check-ins and a look at whether milestones were actually finished.",
        ],
      },
      {
        heading: "Boundaries",
        paragraphs: [
          "VIA does not replace elected officers or override local bylaws. Officers keep fiduciary responsibility and decision authority. Legal, tax, and other regulated work is referred to qualified advisers.",
        ],
      },
    ],
  },
  {
    slug: "connect",
    name: "VIA Connect",
    pillar: "Support",
    summary: "A national network for leaders of veteran-serving organizations.",
    intent: "Build relationships and shared practice without taking over local posts.",
    sections: [
      {
        heading: "What Connect would do",
        paragraphs: [
          "VIA Connect is the networking division: peer roundtables, introductions to vetted vendors and sponsors, department-level networking, shared practices, and the possibility of group purchasing.",
        ],
      },
      {
        heading: "What it would not claim",
        paragraphs: [
          "A directory or an introduction is not an endorsement of a vendor, and it is not a partnership with any veterans service organization. Referral compensation and conflicts would be disclosed.",
          "No posts, departments, or companies are listed as partners on this site. None have been confirmed.",
        ],
      },
    ],
  },
  {
    slug: "digital",
    name: "VIA Digital",
    pillar: "Support",
    summary: "Websites, communications, and everyday digital tools for posts.",
    intent: "Give veteran-serving organizations modern infrastructure they control.",
    sections: [
      {
        heading: "What Digital would do",
        paragraphs: [
          "VIA Digital covers accessible websites, event calendars, email newsletters, social media templates, and digital membership workflows. Where a post already accepts gifts, VIA can help present that post’s own giving options. VIA itself is not accepting donations.",
        ],
      },
      {
        heading: "Ownership and privacy",
        paragraphs: [
          "Account ownership stays with the organization. Access controls and privacy practices are part of the work, not an afterthought. A launch checklist, brand templates, and basic analytics reporting are the planned deliverables.",
        ],
      },
    ],
  },
  {
    slug: "foundation",
    name: "VIA Foundation",
    pillar: "Fund",
    summary: "A future internal grantmaking program. Not a separate charity, and not open.",
    intent: "Charitable grantmaking and direct program assistance, when VIA is able to do that lawfully.",
    sections: [
      {
        heading: "What the name means",
        paragraphs: [
          "VIA Foundation is a proposed internal program of Veteran Impact Alliance, not a separate corporation and not a private foundation. The name does not create a second legal entity.",
          "Grants are not available. VIA is not soliciting gifts for this program.",
        ],
      },
      {
        heading: "Flagship programs",
        paragraphs: [
          "When grantmaking can begin, three programs are the design: Rebuild for facility accessibility, safety, and repairs tied to charitable use; Empower for resources that strengthen officers, technology, and charitable program development; and Relief for emergency assistance and disaster recovery.",
        ],
      },
      {
        heading: "Who could receive a grant",
        paragraphs: [
          "Eligible veteran-serving organizations, including 501(c)(19) posts, where a grant is restricted to a qualifying charitable purpose. Recipient status, the project budget, and the intended use would be verified.",
          "VIA would keep discretion over charitable funds. This is not a pass-through for unrestricted post expenses.",
        ],
      },
      {
        heading: "How a future award would move",
        paragraphs: [
          "Application: status, scope, budget, charitable purpose, facility use, and conflicts. Independent review of need, charitable impact, feasibility, budget, and the ability to report. A restricted grant agreement with milestones and a duty to return misused or unused funds. Disbursement that prefers paying an approved vendor directly for construction. Accountability through invoices, reconciliation, and a report of what the money did.",
          "There is no automatic preference for organizations that also buy services from VIA. Anyone with a conflict would step out of the decision. Jake Whetstone would recuse himself from any future grant to a post where he is an officer.",
        ],
      },
    ],
  },
];

export type Program = {
  slug: string;
  name: string;
  summary: string;
  paragraphs: string[];
};

export const programs: Program[] = [
  {
    slug: "rebuild",
    name: "Rebuild",
    summary: "Facility accessibility, safety, repairs, and expansion tied to charitable work.",
    paragraphs: [
      "VIA Rebuild is the facility program inside the future grantmaking design. It is aimed at accessibility, safety, repairs, and expansion that can be attributed to qualifying charitable activities.",
      "If construction funding is ever awarded, the preference is to pay an approved vendor directly, with reimbursement or a restricted advance only where that is the sounder path.",
      "Rebuild is not open. VIA cannot make these grants until it exists as a corporation and can lawfully hold and restrict charitable funds.",
    ],
  },
  {
    slug: "empower",
    name: "Empower",
    summary: "Resources that strengthen officers, technology, and charitable program development.",
    paragraphs: [
      "VIA Empower is the capacity program: resources that strengthen officers in their roles, technology modernization, and help building charitable programs a post can run.",
      "It sits beside VIA Academy and VIA Digital, but it is the charitable-funding side of that work, not a class list and not a website package. Support for officers to grow in their roles is part of the design.",
      "Nothing here is an offer of a scholarship or a technology grant. Empower is described so posts can see what VIA intends to fund when grantmaking becomes possible.",
    ],
  },
  {
    slug: "relief",
    name: "Relief",
    summary: "Emergency veteran assistance, disaster recovery, and restoration of charitable services.",
    paragraphs: [
      "VIA Relief is for emergency assistance to veterans, disaster recovery, and the work of getting a post’s charitable services running again after a disruption.",
      "As with the other programs, funds would be restricted, documented, and reported. Relief is not an open emergency fund, and this website is not a place to request or send disaster money.",
      "A post facing an immediate emergency should use the resources already available in its community and through its own department. VIA cannot receive or distribute relief funds yet.",
    ],
  },
];

export function divisionBySlug(slug: string) {
  return divisions.find((division) => division.slug === slug);
}

export function programBySlug(slug: string) {
  return programs.find((program) => program.slug === slug);
}
