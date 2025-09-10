"use client";
import { CharacterType } from "@/types/charater";
import { CharacterCard } from "./CharacterCard";
import { useRef, useState } from "react";
import gsap from "gsap";
import { Button, Modal } from "antd";
import { CharacterForm } from "./CharacterForm";
import { useStore } from "@/stores";

export const mockCharacters: CharacterType[] = [
  {
    id: 1,
    created_at: "2024-01-15T10:30:00Z",
    name: "凌风",
    age: 28,
    gender: "男",
    description: "来自东方的剑术大师，擅长快速攻击和闪避",
    events: "参加过三次武林大会，曾击败魔教长老",
    skills: "疾风剑法, 轻功, 点穴",
    force: "正道联盟",
    stage: "宗师",
    stage_description: "剑法已达化境，内力深厚",
    items: {
      weapon: "青锋剑",
      armor: "流云袍",
      accessories: ["玉佩", "药囊"],
    },
  },
  {
    id: 2,
    created_at: "2024-01-16T14:20:00Z",
    name: "紫萱",
    age: 24,
    gender: "女",
    description: "精通医术和毒术的医仙传人",
    events: "救治过瘟疫村民，破解过奇毒",
    skills: "医术, 毒术, 针灸, 草药识别",
    force: "医仙谷",
    stage: "高手",
    stage_description: "医术精湛，毒术造诣深厚",
    items: {
      weapon: "银针",
      armor: "素白衣",
      accessories: ["药箱", "毒经"],
    },
  },
  {
    id: 3,
    created_at: "2024-01-17T09:45:00Z",
    name: "铁山",
    age: 35,
    gender: "男",
    description: "力大无穷的硬功高手，防御力极强",
    events: "曾一人抵挡百人围攻，守护重要据点",
    skills: "金钟罩, 铁布衫, 罗汉拳",
    force: "少林寺",
    stage: "大师",
    stage_description: "外家功夫登峰造极，内功修为亦不俗",
    items: {
      weapon: "金刚杵",
      armor: "重甲",
      accessories: ["佛珠", "酒壶"],
    },
  },
  {
    id: 4,
    created_at: "2024-01-18T16:10:00Z",
    name: "影舞",
    age: 22,
    gender: "女",
    description: "神秘的暗影刺客，行动如鬼魅",
    events: "完成过数十次暗杀任务，从未失手",
    skills: "潜行, 暗杀, 伪装, 飞镖",
    force: "影杀阁",
    stage: "精英",
    stage_description: "暗杀技巧出神入化，轻功卓越",
    items: {
      weapon: "匕首",
      armor: "夜行衣",
      accessories: ["面具", "毒镖"],
    },
  },
  {
    id: 5,
    created_at: "2024-01-19T11:25:00Z", 
    name: "云瑶",
    age: 26,
    gender: "女",
    description: "擅长音律攻击的琴师，以内功驾驭音波",
    events: "用琴音平息过暴乱，治疗过心魔",
    skills: "音波功, 内功心法, 琴艺",
    force: "音律门",
    stage: "宗师",
    stage_description: "音律与内功完美结合，已达天人合一之境",
    items: {
      weapon: "古琴",
      armor: "长裙",
      accessories: ["琴谱", "玉簪"],
    },
  },
];

export const CharacterList = () => {
  const { selectedCharacters, setSelectedCharacters } = useStore();
  const [open, setOpen] = useState(false);
  const [item, setItem] = useState<CharacterType | null>(null);
  const list = mockCharacters;
  const ref = useRef<HTMLDivElement>(null);
  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (ref.current) {
      gsap.to(ref.current, {
        scrollLeft: ref.current.scrollLeft + e.deltaY,
        duration: 0.1,
        ease: "none",
      });
    }
  };
  return (
    <div ref={ref}>
      <div
        className="flex gap-4 w-[1000px] overflow-x-auto"
        onWheel={handleWheel}
      >
        {list.map((item, index) => (
          <CharacterCard
            key={index}
            isSelected={selectedCharacters.some((_item) => _item.id === item.id)}
            onSelect={(_item) => {
              setSelectedCharacters([...selectedCharacters, _item]);
            }}
            item={item}
            onEdit={(_item) => {
              setOpen(true);
              setItem(_item);
            }}
          ></CharacterCard>
        ))}
      </div>
      <div>
        <Button onClick={() => {
          setOpen(true);
          setItem(null);
        }}>添加</Button>
        <Modal open={open} onCancel={() => setOpen(false)} destroyOnClose>
          <CharacterForm item={item} />
        </Modal>
      </div>
    </div>
  );
};
