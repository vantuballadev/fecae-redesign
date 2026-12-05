export type Service = {
  slug: string;
  title: string;
  navTitle: string;
  summary: string;
  icon: string;
  intro: string;
  forWhom: string[];
  expect: string[];
  facts?: { label: string; value: string }[];
  related: string[];
};

export const services: Service[] = [
  {
    slug: "home-visiting",
    title: "Home Visiting",
    navTitle: "Home Visiting",
    summary:
      "Parenting support and child development guidance through personalized home visits with a qualified family educator.",
    icon: "home",
    intro:
      "Home Visiting is our most popular service. An educator comes to your home to help you set goals that support your child's development, and to offer support, assessments, ideas and a listening ear along the way.",
    forWhom: [
      "Families with children from birth to 8 years of age living in the Anglophone East region.",
      "Parents and caregivers who have questions or concerns about their child's development, behaviour or routines.",
      "Families navigating medical issues, family dynamics or day-to-day challenges who would like another perspective.",
      "Any family who would simply like ideas and encouragement — no concern is too small.",
    ],
    expect: [
      "A conversation about what is going well and what you would like support with.",
      "Goals set together, at a pace that works for your family.",
      "Ideas, activities and information you can use between visits.",
      "Developmental information and, where appropriate, assessments.",
      "Connection to other community-based services when that would help.",
    ],
    facts: [
      {
        label: "Children participating",
        value: "≈ 300 each month across Anglophone East",
      },
      { label: "Cost", value: "Free and voluntary" },
      { label: "Where", value: "In your own home" },
    ],
    related: ["group-based-parenting", "screening-referrals", "infant-parent-attachment"],
  },
  {
    slug: "group-based-parenting",
    title: "Group-Based Parenting Programs",
    navTitle: "Group-Based Parenting Programs",
    summary:
      "Programs for parents and children that cover infant cues, healthy habits, social problem solving, confidence and behaviour.",
    icon: "users",
    intro:
      "Our group-based parenting programs bring parents and children together from birth to 8 years of age. Groups cover a range of topics, from understanding infant cues and building healthy habits for toddlers to social problem solving, confidence and behavioural challenges.",
    forWhom: [
      "Parents and caregivers of children from birth to 8 years old.",
      "Families who enjoy learning alongside other parents and caregivers.",
      "Parents looking for practical strategies for everyday parenting moments.",
    ],
    expect: [
      "Facilitated sessions led by experienced family educators.",
      "A welcoming space to share questions with other parents.",
      "Practical ideas to try at home with your child.",
      "Information about additional one-to-one support if you would like it.",
    ],
    facts: [
      { label: "Ages", value: "Birth to 8 years" },
      { label: "Cost", value: "Free and voluntary" },
      { label: "Formats", value: "In person and virtual sessions" },
    ],
    related: ["home-visiting", "screening-referrals", "transition-to-school"],
  },
  {
    slug: "screening-referrals",
    title: "Screening & Referrals",
    navTitle: "Screening & Referrals",
    summary:
      "Support identifying developmental needs and connecting your family with appropriate community-based services.",
    icon: "search",
    intro:
      "When you contact us, there is a screening process to determine eligibility and to understand which of our services best fits your family's needs. From there, we help connect you with community-based services and partner agencies when another resource is the right fit.",
    forWhom: [
      "Parents and legal guardians with questions about their child's development.",
      "Professionals who, with legal consent from parents or guardians, would like to refer a family.",
      "Families who are not sure which service they need and would like guidance.",
    ],
    expect: [
      "A conversation about your question or concern.",
      "Information about the services that fit your family's situation.",
      "Referrals and warm connections to partner agencies when appropriate.",
      "Your information kept confidential and shared only with your consent.",
    ],
    facts: [
      { label: "First step", value: "Call, email or send a referral" },
      { label: "Confidentiality", value: "Information shared only with your consent" },
    ],
    related: ["home-visiting", "transition-to-school", "developmental-child-care"],
  },
  {
    slug: "infant-parent-attachment",
    title: "Infant-Parent Attachment",
    navTitle: "Infant-Parent Attachment",
    summary:
      "Guidance on building a secure, healthy attachment between infants and their parents or caregivers.",
    icon: "heart",
    intro:
      "Learn about the importance of building a secure attachment in infants 6 to 18 months old, and discover how to help your baby learn that they can depend on you. This program is offered one-to-one through home visits with one of our qualified educators.",
    forWhom: [
      "Parents and caregivers of infants between 6 and 18 months old.",
      "Families who would like to understand their baby's cues and build confidence in responding to them.",
      "Caregivers who would like support strengthening the parent–child relationship.",
    ],
    expect: [
      "One-to-one home visits with a qualified educator.",
      "Information about attachment and what it looks like day to day.",
      "Gentle guidance using approaches such as Modified Interaction Guidance.",
      "Time to ask questions about your baby's development and behaviour.",
    ],
    facts: [
      { label: "Ages", value: "6 to 18 months" },
      { label: "Format", value: "One-to-one home visits" },
    ],
    related: ["home-visiting", "group-based-parenting", "screening-referrals"],
  },
  {
    slug: "transition-to-school",
    title: "Transition to School",
    navTitle: "Transition to School",
    summary:
      "EYE-DA screening and follow-up support for children preparing to enter kindergarten in New Brunswick.",
    icon: "school",
    intro:
      "Before entering kindergarten in New Brunswick, children participate in an assessment called the Early Years Evaluation — Direct Assessment (EYE-DA). FECAE conducts the EYE-DA at each Anglophone East school and provides follow-up support for children who experience difficulty and whose parents request extra support.",
    forWhom: [
      "Families of children preparing to enter kindergarten in the Anglophone East School District.",
      "Parents who would like additional support after their child's EYE-DA.",
      "Families looking for ways to help their child feel ready for school.",
    ],
    expect: [
      "The EYE-DA completed at your child's Anglophone East school.",
      "Follow-up support when a child experiences difficulty and parents request it.",
      "Home visits to work on specific goals, if that is helpful.",
      "Parent–child Active Learning Groups at each school.",
      "Access to our regular Early Intervention Home Visiting program.",
    ],
    facts: [
      { label: "Schools", value: "25 schools across Anglophone East" },
      { label: "Assessment", value: "Early Years Evaluation — Direct Assessment" },
      { label: "Cost", value: "Free and voluntary" },
    ],
    related: ["home-visiting", "developmental-child-care", "group-based-parenting"],
  },
  {
    slug: "developmental-child-care",
    title: "Developmental Child Care",
    navTitle: "Developmental Child Care",
    summary:
      "Information about childcare or preschool funding for eligible children aged 3 to 5.",
    icon: "blocks",
    intro:
      "For children aged 3 to 5 who qualify, funding for up to 12 hours per week of daycare or preschool may be available. Our team can explain the program and help you understand whether it may be an option for your child.",
    forWhom: [
      "Families with children aged 3 to 5 years old.",
      "Parents who would like information about childcare or preschool funding.",
      "Families who are unsure whether their child qualifies and would like to ask.",
    ],
    expect: [
      "A clear explanation of the program and how it works.",
      "Information about eligibility, confirmed with our team rather than assumed.",
      "Support connecting this program with your child's other services.",
      "Continuity with our Transition to Kindergarten work.",
    ],
    facts: [
      { label: "Ages", value: "3 to 5 years" },
      { label: "Funding", value: "Up to 12 hours per week of daycare or preschool, for children who qualify" },
    ],
    related: ["transition-to-school", "screening-referrals", "home-visiting"],
  },
];

export const getService = (slug: string) =>
  services.find((service) => service.slug === slug);
