export type EventType = {
  id: bigint | number;
  created_at: Date | string;
  user_id?: string | null;
  time?: string | null;
  description?: string | null;
  name?: string | null;
  noval_id?: bigint | number | null;
};

// 创建事件数据的类型（不需要 id 和 created_at）
export type CreateEventInput = Omit<EventType, 'id' | 'created_at'>;

// 更新事件数据的类型（所有字段都是可选的）
export type UpdateEventInput = Partial<Omit<EventType, 'id' | 'created_at'>>;
