// export type Character = {
//     id: bigint | number;
//     created_at: Date | string;
//     user_id: string;
//     name: string;
//     age: number;
//     gender: string;
//     description: string;
//     events: string;
//     skills: string;
//     force: string;
//     stage: string;
//     stage_description: string;
//     items: any; // 根据实际数据结构可以定义更具体的类型
//   };

// 或者如果要用驼峰命名法（推荐在前端使用）
export type CharacterType = {
  id: bigint | number;
  created_at: Date | string | null;
  user_id?: string | null;
  name: string;
  age: number;
  gender: string;
  description: string;
  events: string;
  skills: string;
  force: string;
  stage: string;
  stage_description: string;
  items: any;
};

// 创建数据的类型（可能不需要ID和created_at）
//   export type CreateCharacter = Omit<Character, 'id' | 'created_at'>;

// 更新数据的类型（所有字段都是可选的）
//   export type UpdateCharacter = Partial<Character>;
