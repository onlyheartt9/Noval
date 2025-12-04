"use client";
import { useEffect, useState } from "react";
import {
  SelectTool,
  stopEventPropagation,
  Tldraw,
  TLEditorComponents,
  TextShapeUtil,
  tipTapDefaultExtensions,
  useEditor,
  useValue,
  createShapeId,
} from "tldraw";
import { CustomShapeUtil } from "./Test";
import { MyCustomTool } from "./CustomTool";
import { CustomTextShape } from "./CustomText";
import { ItemToolBar } from "./components/ItemToolBar";
import { AiReplyContentShape } from "./components/AiReplyContent";
import {
  createShape,
  getEmptyPosition,
  getRightmostShape,
  zoomToShape,
} from "./components/utils";
import { title } from "process";
import { ChatInput } from "./components/ChatInput";
import { Button } from "antd";
// import { NewGameShape } from "./components/NewGame";
//@ts-ignore
SelectTool.id = "my-custom-tool";
const tools = [MyCustomTool];
const shapeUtils = [
  CustomShapeUtil,
  CustomTextShape,
  AiReplyContentShape,
  // NewGameShape,
];

// [4]
export default function OnTheCanvasExample() {
  //@ts-ignore
  // window.parseGithub = parseGithub;
  return (
    <div id="tldraw-board" className="tldraw__editor h-[800px] relative">
      <Tldraw
        persistenceKey="things-on-the-canvas-example"
        // components={components}
        hideUi
        tools={tools}
        initialState="select"
        shapeUtils={shapeUtils}
        onMount={(editor) => {
          //@ts-ignore
          window.eee = editor;
          editor.user.updateUserPreferences({ isSnapMode: true });
        }}
      >
        {/* <Bar></Bar> */}
        {/* <ItemToolBar></ItemToolBar> */}
        <div className=" absolute left-[50%] bottom-[0] pb-[20px] translate-x-[-50%]">
          <ChatInput></ChatInput>
        </div>
      </Tldraw>
    </div>
  );
}

const Bar = () => {
  const editor = useEditor();

  return (
    <div className=" absolute top-0 left-0 flex items-center z-[1000]">
      <Button
        onClick={() => {
          editor.createShapes([
            {
              type: "star",
              props: { points: 5, w: 100, h: 100 },
            },
          ]);
        }}
      >
        Star
      </Button>
      <Button
        onClick={() => {
          const { id, update } = createShape(editor, {
            type: "ai-reply",
            props: {
              title: "title1",
              loading: true,
            },
          });
          setTimeout(() => {
            update({
              title: "title2",
              loading: false,
              print: true,
              text: "texttexttexttexttexttexttexttexttexttexttexttexttexttexttexttexttexttexttexttexttexttexttexttexttexttexttexttext",
            });
          }, 3000);
        }}
      >
        ai-reply
      </Button>
      <Button
        onClick={() => {
          const { id, update } = createShape(editor, {
            type: "new-game",
            props: {
              title: "title1",
              loading: true,
            },
          });
        }}
      >
        new-game
      </Button>
    </div>
  );
};
