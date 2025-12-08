export type ChapterType = {
  id: bigint | number;
  created_at: Date | string;
  user_id?: string | null;
  characters?: any | null; // jsonb 类型
  content?: string | null;
  title?: string | null;
  noval_id?: bigint | number | null;
};

// 创建章节数据的类型（不需要 id 和 created_at）
export type CreateChapterInput = Omit<ChapterType, 'id' | 'created_at'>;

// 更新章节数据的类型（所有字段都是可选的）
export type UpdateChapterInput = Partial<Omit<ChapterType, 'id' | 'created_at'>>;
