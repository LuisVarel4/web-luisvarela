/** Subjects the articles can be filtered by. Their names are the `topic.*` texts in src/i18n/ui.ts. */
export const topicIds = ['ai', 'security', 'programming', 'guides'] as const;
export type Topic = (typeof topicIds)[number];
