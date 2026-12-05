export type Session = {
  title: string;
  program: string;
  dates: string;
  time: string;
  location: string;
  start: string;
  description: string;
  note?: string;
  status: "open" | "virtual";
};

// Sessions exactly as currently published by FECAE on fecae.com.
export const sessions: Session[] = [
  {
    title: "Circle of Security Parenting",
    program: "Group-Based Parenting Program",
    dates: "Thursday, March 12 – Thursday, April 30, 2026",
    time: "9:30 a.m. – 11:30 a.m.",
    location: "Contact us for the location",
    start: "2026-03-12",
    description:
      "An eight-week group for caregivers who want to strengthen their relationship with their child through a deeper understanding of attachment and emotional development.",
    note: "Childminding may be available based on interest.",
    status: "open",
  },
  {
    title: "Triple P Positive Parenting",
    program: "Group-Based Parenting Program",
    dates: "January 20 – March 10, 2026",
    time: "6:30 p.m. – 9:00 p.m.",
    location: "Virtual, via Zoom",
    start: "2026-01-20",
    description:
      "A supportive group program offering practical, proven strategies for everyday parenting challenges, from routines and behaviour to confidence and connection.",
    status: "virtual",
  },
];

export const groups = [
  {
    name: "Triple P Positive Parenting",
    description:
      "A group program offering practical strategies for the everyday challenges of parenting, from routines and behaviour to confidence and connection.",
    icon: "users",
    format: "In person and virtual",
  },
  {
    name: "Circle of Security Parenting",
    description:
      "An eight-week group that helps caregivers understand attachment and emotional development, and strengthen their relationship with their child.",
    icon: "heart",
    format: "8 weekly sessions",
  },
  {
    name: "Active Learning Groups",
    description:
      "Parent–child groups offered at each Anglophone East school, supporting children's learning alongside their caregivers.",
    icon: "blocks",
    format: "At your school",
  },
  {
    name: "Building Resilience in Young Children",
    description:
      "A group for parents and caregivers focused on helping young children build confidence and resilience.",
    icon: "spark",
    format: "Group sessions",
  },
];
