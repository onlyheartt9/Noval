export type ForceType = {
  id: bigint | number;
  created_at: Date | string;
  user_id?: string | null;
  name?: string | null;
  description?: string | null;
  noval_id?: bigint | number | null;
};

// 创建势力数据的类型（不需要 id 和 created_at）
export type CreateForceInput = Omit<ForceType, 'id' | 'created_at'>;

// 更新势力数据的类型（所有字段都是可选的）
export type UpdateForceInput = Partial<Omit<ForceType, 'id' | 'created_at'>>;