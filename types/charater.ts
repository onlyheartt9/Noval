export type CharacterType = {
  id: bigint | number;
  created_at: Date | string;
  user_id: string; // NOT NULL 字段
  name: string; // NOT NULL 字段
  age?: bigint | number | null;
  gender?: string | null;
  description?: string | null;
  events?: string | null;
  skills?: string | null;
  force?: string | null;
  stage?: string | null;
  stage_description?: string | null;
  items?: string | null;
  noval_id?: bigint | number | null;
};

// 创建角色数据的类型（不需要 id 和 created_at）
export type CreateCharacterInput = Omit<CharacterType, 'id' | 'created_at'>;

// 更新角色数据的类型（除了 user_id 和 name，其他字段都是可选的）
export type UpdateCharacterInput = Partial<Omit<CharacterType, 'id' | 'created_at' | 'user_id'>>;
