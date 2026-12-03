/**
 * Every word and number in the sample. The channel is made up: these are example
 * amounts chosen to make the idea clear. They are not averages or estimates.
 */
export const money = {
  question: 'How do free videos make money?',
  note: 'MADE-UP CHANNEL · EXAMPLE NUMBERS, NOT AVERAGES',
  making: {title: 'FIRST, MAKE ONE VIDEO', steps: ['Research', 'Script', 'Animate', 'Edit'], day: 'DAY', days: 21},
  views: {title: 'THEN PEOPLE WATCH', count: 100_000, unit: 'VIEWS', free: 'They pay nothing to watch'},
  streams: {
    title: 'MONEY ARRIVES FOUR WAYS',
    merged: 'NOW IT IS ONE POT',
    items: [
      {key: 'ads', name: 'Ads', how: 'shown on the video', amount: 400},
      {key: 'sponsor', name: 'Sponsor', how: 'pays for a mention', amount: 900},
      {key: 'members', name: 'Members', how: 'chip in monthly', amount: 300},
      {key: 'shop', name: 'Own shop', how: 'sells its designs', amount: 400},
    ],
    total: 'CAME IN',
  },
  costs: {
    title: 'THEN THE COSTS COME OUT',
    items: [
      {name: 'Editor', amount: 600},
      {name: 'Music and software', amount: 150},
      {name: 'Set aside for tax', amount: 400},
    ],
    left: 'LEFT FOR THE CREATOR',
    period: 'for 3 weeks of work',
  },
  takeaway: {title: 'Views are only part of the story', small: 'Count what comes in, and what goes out.'},
} as const;

export type SourceKey = (typeof money.streams.items)[number]['key'];

export const sum = (items: readonly {amount: number}[]) => items.reduce((total, item) => total + item.amount, 0);

export const dollars = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`;
