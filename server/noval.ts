'use client';

import { createClient } from '@/lib/supabase/client';
import { NovalType, CreateNovalInput, UpdateNovalInput } from '@/types';

/**
 * 获取用户的所有小说列表
 * @param options 查询选项
 * @returns 小说列表和总数
 */
export const getNovalList = async (options?: {
  page?: number;
  limit?: number;
  search?: string;
}) => {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    throw new Error('用户未登录');
  }

  let query = supabase
    .from('Noval')
    .select('*', { count: 'exact' })
    .order('created_at', { ascending: false });

  // 搜索功能 - 只处理有效的搜索关键词
  if (options?.search && typeof options.search === 'string' && options.search.trim().length > 0) {
    const searchTerm = options.search.trim();
    query = query.or(
      `name.ilike.%${searchTerm}%,description.ilike.%${searchTerm}%`
    );
  }

  // 分页
  if (options?.page && options?.limit) {
    const from = (options.page - 1) * options.limit;
    const to = from + options.limit - 1;
    query = query.range(from, to);
  }

  const { data, error, count } = await query;

  if (error) {
    throw new Error(`获取小说列表失败: ${error.message}`);
  }

  return {
    data: (data || []) as NovalType[],
    count: count || 0,
  };
};

/**
 * 根据 ID 获取单个小说
 * @param id 小说 ID
 * @returns 小说数据
 */
export const getNovalById = async (id: number): Promise<NovalType> => {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    throw new Error('用户未登录');
  }

  const { data, error } = await supabase
    .from('Noval')
    .select('*')
    .eq('id', id)
    .single();

  if (error) {
    throw new Error(`获取小说失败: ${error.message}`);
  }

  if (!data) {
    throw new Error('小说不存在');
  }

  return data as NovalType;
};

/**
 * 创建新小说
 * @param input 小说数据
 * @returns 创建的小说数据
 */
export const createNoval = async (
  input: CreateNovalInput
): Promise<NovalType> => {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    throw new Error('用户未登录');
  }

  // 验证名称不能为空
  if (!input.name || input.name.trim().length === 0) {
    throw new Error('小说名称不能为空');
  }

  // 构建插入数据，处理空值
  const insertData: {
    name: string;
    description?: string | null;
  } = {
    name: input.name.trim(),
  };

  // 只有当 description 有值时才添加，否则为 null
  if (input.description !== undefined && input.description !== null) {
    insertData.description = input.description.trim().length > 0 
      ? input.description.trim() 
      : null;
  } else {
    insertData.description = null;
  }

  const { data, error } = await supabase
    .from('Noval')
    .insert(insertData)
    .select()
    .single();

  if (error) {
    throw new Error(`创建小说失败: ${error.message}`);
  }

  if (!data) {
    throw new Error('创建小说失败：未返回数据');
  }

  return data as NovalType;
};

/**
 * 更新小说信息
 * @param id 小说 ID
 * @param input 更新的数据
 * @returns 更新后的小说数据
 */
export const updateNoval = async (
  id: number,
  input: UpdateNovalInput
): Promise<NovalType> => {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    throw new Error('用户未登录');
  }

  // 验证是否有要更新的字段
  if (input.name === undefined && input.description === undefined) {
    throw new Error('没有需要更新的字段');
  }

  const updateData: Partial<NovalType> = {};

  // 处理名称更新
  if (input.name !== undefined) {
    if (input.name === null || input.name.trim().length === 0) {
      throw new Error('小说名称不能为空');
    }
    updateData.name = input.name.trim();
  }

  // 处理描述更新
  if (input.description !== undefined) {
    updateData.description = 
      input.description === null || input.description.trim().length === 0
        ? null
        : input.description.trim();
  }

  const { data, error } = await supabase
    .from('Noval')
    .update(updateData)
    .eq('id', id)
    .select()
    .single();

  if (error) {
    throw new Error(`更新小说失败: ${error.message}`);
  }

  if (!data) {
    throw new Error('小说不存在');
  }

  return data as NovalType;
};

/**
 * 删除小说
 * @param id 小说 ID
 * @returns 是否删除成功
 */
export const deleteNoval = async (id: number): Promise<boolean> => {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    throw new Error('用户未登录');
  }

  // 验证 id 是否有效
  if (!id || id <= 0) {
    throw new Error('无效的小说 ID');
  }

  const { error } = await supabase
    .from('Noval')
    .delete()
    .eq('id', id);

  if (error) {
    throw new Error(`删除小说失败: ${error.message}`);
  }

  return true;
};

