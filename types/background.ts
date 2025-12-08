export type BackgroundType = {
  id: bigint | number;
  created_at: Date | string;
  user_id?: string | null;
  level?: any | null; // jsonb 类型
  forces?: string | null;
  description?: string | null;
  noval_id?: bigint | number | null;
};

// 创建背景数据的类型（不需要 id 和 created_at）
export type CreateBackgroundInput = Omit<BackgroundType, 'id' | 'created_at'>;

// 更新背景数据的类型（所有字段都是可选的）
export type UpdateBackgroundInput = Partial<Omit<BackgroundType, 'id' | 'created_at'>>;