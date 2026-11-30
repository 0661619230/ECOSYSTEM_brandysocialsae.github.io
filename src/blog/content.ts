export interface BlogCategory {
  slug: string;
  title: string;
  description: string;
}

export interface BlogArticle {
  slug: string;
  title: string;
  summary: string;
  category: string;
  publishedAt: string;
  readMinutes: number;
  tags: string[];
  coverImage?: string;
  coverAlt?: string;
  sections: Array<{ heading: string; paragraphs: string[] }>;
}

export const SITE = {
  name: 'Brandysocialsae Agency',
  eyebrow: 'CLEAR IDEAS, THOUGHTFUL STORIES',
  heroTitle: 'Make your message memorable.',
  introduction: 'Practical notes on brand voice, content planning, and creating work people can recognize.',
  ecosystemUrl: 'https://github.com/simoouahbiGHALINOA/HYPERSCALE-ecosystem',
};

export const CATEGORIES: BlogCategory[] = [
  { slug: 'brand-storytelling', title: 'Brand storytelling', description: 'Useful ways to make a brand’s message consistent, specific, and easy to remember.' },
];

export const ARTICLES: BlogArticle[] = [
  {
    slug: 'make-the-brand-promise-easy-to-recognize',
    title: 'Make the brand promise easy to recognize',
    summary: 'A focused framework for turning a list of services into one clear message that can guide content decisions.',
    category: 'brand-storytelling',
    publishedAt: '2026-11-30',
    readMinutes: 5,
    tags: ['brand strategy', 'messaging', 'content'],
    sections: [
      {
        heading: 'Start with the audience’s decision',
        paragraphs: [
          'A brand message becomes useful when it helps a real audience make a decision. Before writing a slogan, describe who the work is for, what they are trying to do, and what makes that choice difficult. This is not a demographic list; it is a practical account of the situation the content should clarify.',
          'Then write the value in plain language. Avoid claims such as “the best” unless there is evidence that can support them. A specific, modest promise is easier to trust and easier for a team to repeat consistently.',
        ],
      },
      {
        heading: 'Turn the promise into a content test',
        paragraphs: [
          'A useful promise can act as an editing question: does this post help the audience understand the offer, see how it works, or decide what to do next? If it does none of those things, it may belong to another campaign or need a different angle.',
          'Use a small set of recurring themes rather than inventing a new voice for every post. Themes give a content calendar structure while leaving room for examples, formats, and seasonal changes.',
        ],
      },
      {
        heading: 'Check the experience, not only the copy',
        paragraphs: [
          'The message should match the page, the service, and the follow-up. If a post promises a simple next step, the destination should make that step obvious. Consistency is built across the whole experience, not by repeating the same phrase everywhere.',
          'Review the message with people who do not know the internal shorthand. Ask what they think is being offered and who it is for. Their answer is a more useful signal than whether the line sounds clever in a meeting.',
        ],
      },
    ],
  },
];
