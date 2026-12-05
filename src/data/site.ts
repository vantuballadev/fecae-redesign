export const site = {
  name: "Family & Early Childhood Anglophone East Inc.",
  shortName: "FECAE",
  tagline: "Partners in Parenting",
  url: "https://www.fecae.com",
  description:
    "FECAE is a free, voluntary early intervention agency supporting families with children from birth to 8 years old across the Anglophone East region of New Brunswick.",
  tollFree: "1-855-238-3694",
  local: "506-853-3061",
  fax: "(506) 853-0600",
  email: "reception@fecae.ca",
  facebook: "https://www.facebook.com/faecae/",
  // Preview build for proposal review: keeps every page out of search
  // results. Set to false at launch, and remove the X-Robots-Tag rule in
  // public/_headers.
  previewMode: true,
};

export const offices = [
  {
    city: "Moncton",
    address: ["50 Cameron Street, Suite 102", "Moncton, NB  E1C 9A9"],
    note: "Main office",
  },
  {
    city: "Salisbury",
    address: ["3112 Main Street", "Salisbury, NB  E4J 2L6"],
    note: "Located inside McTavy's general store",
  },
  {
    city: "Hillsborough",
    address: [
      "Hillsborough Elementary School",
      "31 School Lane",
      "Hillsborough, NB  E4H 3B8",
    ],
    note: "Located in the school",
  },
  {
    city: "Sackville",
    address: [
      "Tantramar Regional High School",
      "223 Main Street",
      "Sackville, NB  E4L 4B9",
    ],
    note: "Located in the school",
  },
];

export const nav: {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
}[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  {
    label: "Programs & Services",
    href: "/programs",
    children: [
      { label: "Home Visiting", href: "/programs/home-visiting" },
      {
        label: "Group-Based Parenting Programs",
        href: "/programs/group-based-parenting",
      },
      { label: "Screening & Referrals", href: "/programs/screening-referrals" },
      {
        label: "Infant-Parent Attachment",
        href: "/programs/infant-parent-attachment",
      },
      { label: "Transition to School", href: "/programs/transition-to-school" },
      {
        label: "Developmental Child Care",
        href: "/programs/developmental-child-care",
      },
      { label: "All programs & services", href: "/programs" },
    ],
  },
  { label: "Groups", href: "/groups" },
  { label: "Upcoming Sessions", href: "/sessions" },
  { label: "Staff", href: "/staff" },
  { label: "Links & Resources", href: "/resources" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const organizations = {
  eecd: "Department of Education and Early Childhood Development",
  district: "Anglophone East School District",
};
