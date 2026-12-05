export type Post = {
  title: string;
  date: string;
  displayDate: string;
  excerpt: string;
  href: string;
  category: "Family" | "Children" | "Calm" | "Play" | "Learning";
};

// Posts published on fecae.com/blog-1. Links point to the live articles so
// existing content and URLs are preserved in the redesign.
export const posts: Post[] = [
  {
    title: "Mindfulness for Pre-schoolers",
    date: "2020-07-03",
    displayDate: "July 3, 2020",
    excerpt:
      "Simple, age-appropriate ways to introduce calm and mindfulness to preschool-aged children.",
    href: "https://www.fecae.com/post/mindfulness-for-pre-schoolers",
    category: "Calm",
  },
  {
    title: "Monkeying around!",
    date: "2020-06-22",
    displayDate: "June 22, 2020",
    excerpt:
      "Imaginative monkey-see, monkey-do ideas. One person does the action while the other imitates — then take turns being the monkey.",
    href: "https://www.fecae.com/post/monkeying-around",
    category: "Play",
  },
  {
    title: "The Very Hungry Caterpillar, by Eric Carle",
    date: "2020-06-18",
    displayDate: "June 18, 2020",
    excerpt:
      "Read-along and animated versions of a classic picture book, plus ideas to extend the story at home.",
    href: "https://www.fecae.com/post/the-very-hungry-caterpillar-by-eric-carle",
    category: "Learning",
  },
  {
    title: "Playing with loose parts",
    date: "2020-06-18",
    displayDate: "June 18, 2020",
    excerpt:
      "Loose parts play, a term coined by architect Simon Nicholson, and how open-ended materials support children's learning.",
    href: "https://www.fecae.com/post/playing-with-loose-parts",
    category: "Play",
  },
  {
    title: "Frogs",
    date: "2020-06-18",
    displayDate: "June 18, 2020",
    excerpt:
      "One of our educators reads \"Leap Back Home to Me\" by Lauren Thompson, with follow-up activity ideas.",
    href: "https://www.fecae.com/post/frogs",
    category: "Learning",
  },
  {
    title: "Goldilocks & the Three Bears",
    date: "2020-06-12",
    displayDate: "June 12, 2020",
    excerpt:
      "Listen to one or all of these versions of the story, then try the suggested extensions together.",
    href: "https://www.fecae.com/post/goldilocks-the-three-bears",
    category: "Learning",
  },
  {
    title: "Construction & community workers",
    date: "2020-06-04",
    displayDate: "June 4, 2020",
    excerpt:
      "Imaginative play ideas featuring community workers and vehicles, including a cardboard city you can build together.",
    href: "https://www.fecae.com/post/construction-community-workers",
    category: "Play",
  },
  {
    title: "Reading stories",
    date: "2020-06-04",
    displayDate: "June 4, 2020",
    excerpt:
      "Tips for sharing books with your child, including the Hanen Centre's guidance on reading together.",
    href: "https://www.fecae.com/post/reading-stories",
    category: "Learning",
  },
  {
    title: "Basic skills for kindergarten",
    date: "2020-06-04",
    displayDate: "June 4, 2020",
    excerpt:
      "A few basic skills to work on with children who will be attending kindergarten — a useful resource for all children.",
    href: "https://www.fecae.com/post/basic-skills-for-kindergarten",
    category: "Learning",
  },
  {
    title: "Card games",
    date: "2020-06-02",
    displayDate: "June 2, 2020",
    excerpt:
      "Card games are educational, teach social skills and are just plain fun — a simple alternative to screens.",
    href: "https://www.fecae.com/post/card-games",
    category: "Play",
  },
  {
    title: "Why is play important?",
    date: "2020-05-28",
    displayDate: "May 28, 2020",
    excerpt:
      "Play is how children learn. Through play, children develop a better understanding of their world.",
    href: "https://www.fecae.com/post/why-is-play-important",
    category: "Play",
  },
  {
    title: "We're Going on a Bear Hunt, retold by Michael Rosen",
    date: "2020-05-26",
    displayDate: "May 26, 2020",
    excerpt:
      "Several versions of the story to read along with, and ideas for acting it out at home.",
    href: "https://www.fecae.com/post/we-re-going-on-a-bear-hunt-retold-by-michael-rosen",
    category: "Learning",
  },
  {
    title: "Who Took the Farmer's Hat, by Joan L. Nodset",
    date: "2020-05-22",
    displayDate: "May 22, 2020",
    excerpt:
      "A read-along of the book to share with your child, with prompts for talking about the story.",
    href: "https://www.fecae.com/post/who-took-the-farmer-s-hat-by-joan-l-nodset",
    category: "Learning",
  },
  {
    title: "A calming moment",
    date: "2020-04-23",
    displayDate: "April 23, 2020",
    excerpt:
      "Submitted by Ruth Boyd: a reflection on finding calm in a noisy, busy world — and what that can teach us as parents.",
    href: "https://www.fecae.com/post/family-early-childhood",
    category: "Family",
  },
];
