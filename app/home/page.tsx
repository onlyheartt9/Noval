import { CharacterList } from "@/components/Character/CharaceterList";
import OnTheCanvasExample from "@/components/Tldraw";

export default function Home() {
  return (
    <div className="w-full h-full relative">
      <div className="absolute top-0 left-[50%] translate-x-[-50%] z-10">
        {/* <CharacterList></CharacterList> */}
      </div>

      <OnTheCanvasExample></OnTheCanvasExample>
    </div>
  );
}
