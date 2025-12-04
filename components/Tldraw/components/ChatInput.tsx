// import { toast } from "@/components/Toast";
import { classNames } from "@/utils/classNames";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpIcon, StopIcon } from "./icons";
import { useEditor, useValue } from "tldraw";
import ArticleIcon from "@mui/icons-material/Article";
import InsertPhotoIcon from "@mui/icons-material/InsertPhoto";
import HighlightOffIcon from "@mui/icons-material/HighlightOff";
import { zoomToShape } from "./utils";
import { useStore } from "@/stores";
import { Tag } from "antd";
import { CloseOutlined } from "@ant-design/icons";
// import { chatMessage } from "@/services/ai";
export function ChatInput({}: any) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [isFocus, setIsFocus] = useState(false);
  const [input, setInput] = useState("");
  const adjustHeight = () => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${Math.max(
        textareaRef.current.scrollHeight + 2,
        98
      )}px`;
    }
  };
  const resetHeight = () => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = "98px";
    }
  };
  const handleInput = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(event.target.value);
    adjustHeight();
  };
  useEffect(() => {
    textareaRef.current?.focus();
    setIsFocus(true);
    resetHeight();
  }, []);

  const chat = async () => {
    // const res = await chatMessage(input);
    // console.log(res);
  };
  return (
    <div className="flex flex-col gap-[8px]  w-[700px]">
      <SelectContent></SelectContent>
      {/* <SelectShape></SelectShape> */}
      <div
        className={classNames(
          "relative  flex flex-col  h-fit bg-[#fff] rounded-md !box-content",
          isFocus
            ? " !outline !outline-black-500 !outline-2 !outline-offset-2"
            : ""
        )}
      >
        <textarea
          /// <reference path="" />
          ref={textareaRef}
          value={input}
          style={{ height: "98px" }}
          className=" px-[12px] pt-[8px] pb-[40px] resize-none text-[rgb(9, 9, 11)] text-[16px] leading-[24px]"
          onFocus={() => setIsFocus(true)}
          onBlur={() => setIsFocus(false)}
          onChange={handleInput}
          placeholder="Type here..."
        />
        <div className="absolute left-0 bottom-0 w-full h-[46px] px-[8px] flex items-center justify-between">
          <div></div>
          <ChatInputButton
            disabled={false}
            loading={false}
            onClick={chat}
          ></ChatInputButton>
        </div>
      </div>
    </div>
  );
}

const ChatInputButton = ({ disabled, loading, onClick }: any) => {
  return (
    <div
      className={classNames(
        "text-[#FAFAFA] rounded-full w-[30px] h-[30px] flex items-center justify-center",
        disabled ? "bg-[#E4E4E7]" : "bg-[#18181B] cursor-pointer"
      )}
      onClick={() => {
        if (!loading && !disabled) {
          onClick();
        }
      }}
    >
      {!loading ? (
        <ArrowUpIcon size={16}></ArrowUpIcon>
      ) : (
        <StopIcon size={14} />
      )}
    </div>
  );
};

const TYPE_MAP = {
  "ai-reply": (
    <ArticleIcon className="text-[#000]" sx={{ fontSize: 16 }}></ArticleIcon>
  ),
  image: <InsertPhotoIcon></InsertPhotoIcon>,
};

const SelectShape = () => {
  const editor = useEditor();
  // const [isPointerUp, setPointerup] = useState(true);
  // const camera = useValue("camera", () => editor.getCamera(), [editor]);
  // const [position, setPosition] = useState({ left: 0, top: 0 });
  const selectedShapes = useValue(
    "selected shape ids",
    () => editor.getSelectedShapes(),
    [editor]
  );
  console.log(selectedShapes);
  const toShape = (id: string) => {
    zoomToShape(editor, id);
  };
  const onClose = () => {
    editor.setSelectedShapes([]);
  };
  return (
    <>
      {selectedShapes.length > 0 && (
        <div className="px-[12px] py-[8px] bg-[#fff] rounded-md  h-fit  relative">
          <div className=" select-none text-[#202020] mb-[4px] flex items-center justify-between">
            <div>Chat about:</div>
            <HighlightOffIcon
              className="text-[#666] cursor-pointer"
              sx={{ fontSize: 16 }}
              onClick={onClose}
            ></HighlightOffIcon>
          </div>
          <div className="flex flex-wrap gap-[8px]">
            {selectedShapes?.map((shape: any) => (
              <div
                className="flex items-center gap-[4px] hover:border-[#1677ff] border-[1px] border-[#fff] rounded-md py-[2px] px-[4px] bg-[#f5f5f5] cursor-pointer"
                onClick={() => {
                  // editor.deleteShapes(selectedShapes);
                  toShape(shape.id);
                }}
              >
                <div>{TYPE_MAP[shape.type]}</div>
                <div>{shape.props.title}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
};

const SelectContent = () => {
  const { selectedCharacters, setSelectedCharacters } = useStore();
  console.log(selectedCharacters);
  return (
    <div>
      <div className="flex items-center gap-[8px]">
        <div>选中角色</div>
        {selectedCharacters.map((character) => (
          <Tag
            key={character.id}
            color="blue"
            className="text-[16px] flex items-center gap-[4px] cursor-pointer"
          >
            {character.name}
            <CloseOutlined
              className="cursor-pointer"
              onClick={() => {
                setSelectedCharacters(
                  selectedCharacters.filter((c) => c.id !== character.id)
                );
              }}
            />
          </Tag>
        ))}
      </div>
    </div>
  );
};
