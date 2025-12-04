export type InstrumentType = {
  id: bigint | number;
  name: string; // NOT NULL 字段
};

// 创建工具数据的类型（不需要 id）
export type CreateInstrumentInput = Omit<InstrumentType, 'id'>;

// 更新工具数据的类型（所有字段都是可选的）
export type UpdateInstrumentInput = Partial<Omit<InstrumentType, 'id'>>;

