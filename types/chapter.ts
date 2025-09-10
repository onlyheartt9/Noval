export type ChapterType = {
  id: bigint | number;
  created_at: Date | string;
  user_id: string;
  characters: string;
  content: string;
  title: string;
};
