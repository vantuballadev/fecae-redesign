export type ResourceCategory = {
  title: string;
  icon: string;
  description: string;
  links: { label: string; href: string; note?: string }[];
};

// Links as published on fecae.com/links, grouped into clearer categories.
export const resourceCategories: ResourceCategory[] = [
  {
    title: "Parenting support",
    icon: "heart",
    description:
      "Programs and services that offer parenting information, coaching and support.",
    links: [
      {
        label: "Triple P Positive Parenting Program",
        href: "https://www.triplep-parenting.net/",
        note: "Positive parenting strategies and courses",
      },
      {
        label: "Talk with Me Anglophone East",
        href: "https://www.facebook.com/TalkWithMeAnglophoneEast/",
        note: "Speech, language and communication support",
      },
      {
        label: "Everything Early Years",
        href: "http://www.everythingearlyyears.com/",
        note: "Early years information for New Brunswick families",
      },
    ],
  },
  {
    title: "Child development & health",
    icon: "spark",
    description:
      "Specialized services for children with complex needs, and mental health resources for families.",
    links: [
      {
        label: "NB Navigation Centre for Children with Complex Care Needs",
        href: "https://www.navicarenb.ca/",
        note: "Navigation support for families with complex care needs",
      },
      {
        label: "Atlantic Wellness Centre",
        href: "https://atlanticwellness.org/",
        note: "Community wellness and mental health services",
      },
      {
        label: "Infant Mental Health Promotion — Comfort, Play & Teach",
        href: "https://www.imhpromotion.ca/Resources/Comfort,-Play-Teach",
        note: "Everyday activities that support healthy development",
      },
    ],
  },
  {
    title: "Libraries",
    icon: "book",
    description:
      "Your local public library offers books, programs and free activities for young children.",
    links: [
      {
        label: "Moncton Public Library",
        href: "http://www1.gnb.ca/0003/pages/en/biblio-e.asp?Code=AR",
      },
      {
        label: "Riverview Public Library",
        href: "http://www1.gnb.ca/0003/pages/en/biblio-e.asp?Code=AV",
      },
      {
        label: "Sackville Public Library",
        href: "http://www1.gnb.ca/0003/pages/en/biblio-e.asp?Code=AK",
      },
      {
        label: "Hillsborough Public Library",
        href: "http://www1.gnb.ca/0003/pages/en/biblio-e.asp?code=AH",
      },
      {
        label: "Petitcodiac Public Library",
        href: "http://www1.gnb.ca/0003/pages/en/biblio-e.asp?Code=AE",
      },
    ],
  },
  {
    title: "School & community",
    icon: "school",
    description:
      "School district information and practical tools for families in Anglophone East.",
    links: [
      {
        label: "Anglophone East School District",
        href: "https://web1.nbed.nb.ca/sites/ASD-E/Pages/default.aspx",
        note: "News, schools and calendars",
      },
      {
        label: "Bus Planner",
        href: "http://busplanner.com/",
        note: "School bus routes and schedules",
      },
      {
        label: "FECAE on Facebook",
        href: "https://www.facebook.com/faecae/",
        note: "Program updates, photos and community news",
      },
    ],
  },
];
