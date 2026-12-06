/**
 * Public site copy for Veteran Impact Alliance.
 * Wording follows the November 2026 master brand packet (v2), which controls
 * where it differs from the earlier brand and launch packet.
 *
 * Do not add statistics, partners, testimonials, team members, addresses,
 * phone numbers, prices, or tax-exempt claims. Search this file for TODO.
 */

export const siteUrl = "https://viavets.org";
export const siteName = "Veteran Impact Alliance";
export const shortName = "VIA";
export const positioning = "We serve those who serve veterans.";
export const motto = ["Train", "Fund", "Support"] as const;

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
  alt: "Veteran Impact Alliance logo. Large letters V, I, and A, with a white star on the olive I, the full name, and the motto Train, Fund, Support.",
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
  { name: "Leadership", text: "Officers, committees, meetings, and who is ready to take the next role." },
  { name: "Membership", text: "Who belongs, who has drifted, and how new members are welcomed." },
  { name: "Finances", text: "How money is tracked, what is restricted, and whether the post is grant-ready." },
  { name: "Facilities", text: "Safety, access, and whether the building can support charitable work." },
  { name: "Operations", text: "The routines, volunteers, and records that keep the post running." },
  { name: "Programs", text: "What the post already does for veterans, and what has stalled." },
  { name: "Community presence", text: "How the town sees the post, and who it is not yet reaching." },
] as const;

export const mission =
  "Strengthen veteran-serving organizations through leadership development, financial resources, operational support and strategic partnerships.";

export const vision =
  "A thriving national network of veteran organizations with the resources, knowledge and infrastructure to serve future generations.";

export const aboutLead =
  "Veteran Impact Alliance is being developed to strengthen the organizations that serve America’s veterans. Through training, funding support and operational resources, VIA aims to help veteran nonprofits build effective leadership, improve financial sustainability and expand community impact.";

export const promise =
  "We work alongside existing organizations, respecting their independence while helping them access practical tools, expertise and partnerships. VIA is a support partner, not a competing membership organization.";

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
    "He is building VIA for the posts and chapters that already serve veterans: training for their officers, help becoming grant-ready, and practical support for how those organizations run. VIA is not another membership group competing with them.",
};

export type Division = {
  slug: string;
  name: string;
  pillar: "Train" | "Fund" | "Support";
  summary: string;
  intent: string;
  sections: { heading: string; paragraphs: string[] }[];
};

export const divisions: Division[] = [
  {
    slug: "academy",
    name: "VIA Academy",
    pillar: "Train",
    summary: "Officer education, leadership development, and completion certificates.",
    intent: "Develop capable leaders and stronger nonprofit governance.",
    sections: [
      {
        heading: "What the Academy is for",
        paragraphs: [
          "VIA Academy is the training division. It is being designed to equip volunteer leaders and officers with practical tools for accountable organizations.",
          "Planned topics include role-based onboarding, board and committee responsibilities, meeting procedures, financial stewardship, ethics, and succession planning. Material would be adapted to each organization’s own rules.",
        ],
      },
      {
        heading: "How it would be delivered",
        paragraphs: [
          "Virtual workshops, on-site training, self-paced modules, department-level seminars, and practical templates. Recorded modules, checklists, and train-the-trainer sessions are part of the same model.",
        ],
      },
      {
        heading: "What a post would leave with",
        paragraphs: [
          "An officer onboarding guide, an annual training calendar, a leadership development plan, and internal certificates of completion. Optional follow-up coaching for leadership teams is part of the design.",
          "Academy certificates would be issued by VIA. They are not an external accreditation, and VIA will not describe them as one.",
        ],
      },
    ],
  },
  {
    slug: "funding",
    name: "VIA Funding",
    pillar: "Fund",
    summary: "Grant readiness, fundraising strategy, and capital development.",
    intent: "Help organizations develop sustainable funding and become grant-ready.",
    sections: [
      {
        heading: "What Funding would do",
        paragraphs: [
          "VIA Funding is the grant-readiness and fundraising division. Planned work includes prospect research, readiness assessments, proposal drafting, budget development, fundraising strategy, sponsorship materials, and capital campaign planning.",
          "That is help preparing a post to pursue funding. It is not a promise that an award will follow.",
        ],
      },
      {
        heading: "Deliverables",
        paragraphs: [
          "A funding calendar, a project budget, a case for support, an application package, and a reporting checklist. Related work includes a grant opportunity matrix, campaign plans, and sponsor prospect lists.",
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
          "When grantmaking can begin, three programs are the design: Rebuild for facility accessibility, safety, and repairs tied to charitable use; Empower for leadership education, technology, and charitable program development; and Relief for emergency assistance and disaster recovery.",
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
    summary: "Leadership education, technology, and charitable program development.",
    paragraphs: [
      "VIA Empower is the capacity program: leadership education, technology modernization, and help building charitable programs a post can actually run.",
      "It sits beside VIA Academy and VIA Digital, but it is the charitable-funding side of that work, not a class list and not a website package. Scholarships for leadership education are part of the design.",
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
