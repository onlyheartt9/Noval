import { createClient } from "@/lib/supabase/client";
import { CharacterType } from "@/types/charater";

export const getCharacterList = async () => {
  const supabase = await createClient();
  const { data, error } = await supabase.from("Character").select("*");
  return data;
};

export const addCharacter = async (character: CharacterType) => {
  
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    throw new Error("User not found");
  }
  character.user_id = user.id;
  const { data, error } = await supabase.from("Character").insert([character]);
  return data;
};

export const updateCharacter = async (character: CharacterType) => {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("Character")
    .update(character)
    .eq("id", character.id);
  return data;
};
