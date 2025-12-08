'use client';
import { useSupabase } from "@/components/SupabaseProvider";

export default function Home() {
  const { user } = useSupabase();
  console.log(user);
  return (
    <div className="w-full h-full relative">
      <div className="absolute top-0 left-[50%] translate-x-[-50%] z-10">
        66666
      </div>
    </div>
  );
}
