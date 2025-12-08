export type NovalType = {
  id: bigint | number;
  created_at: Date | string;
  name?: string | null;
  description?: string | null;
};

// 创建小说数据的类型（不需要 id 和 created_at）
export type CreateNovalInput = Omit<NovalType, 'id' | 'created_at'>;

// 更新小说数据的类型（所有字段都是可选的）
export type UpdateNovalInput = Partial<Omit<NovalType, 'id' | 'created_at'>>;

