import { Card, Input } from "@mui/material";
import { debounce } from "lodash";
import { useEffect, useRef } from "react";
import {
  BaseBoxShapeUtil,
  stopEventPropagation,
  useEditor,
} from "tldraw";
// import type { StarShape } from './StarShape'
import { TLBaseShape } from "tldraw";
import { throttle } from "@/utils/throttle";

// 定义 Shape 类型
export type StarShape = TLBaseShape<
  "star",
  { points: number; w: number; h: number }
>;

export class CustomShapeUtil extends BaseBoxShapeUtil<StarShape> {
  static override type = "star";
  override canEdit = () => false;
  override canSnap = () => false;
  override canBeLaidOut = () => true;
  override isAspectRatioLocked = () => true; // 保持比例
  override canResize = () => true; // 允许调整大小


  // 默认属性
  override getDefaultProps(): StarShape["props"] {
    return { points: 5, w: 100, h: 100 };
  }


  // 渲染方法
  override component(props: any) {
    const editor = useEditor();

    return (
      <div
        id={props.id}
        className="w-full h-full bg-red-500 "
        style={{
          pointerEvents: "all",
        }}
        onClick={(e) => {
          stopEventPropagation(e);
        }}
      >
        <div
          contentEditable
          translate="no"
          className="tzztzz cursor-text"
          onInput={(e) => console.log((e.target as HTMLDivElement).innerText)}
        ></div>
        <div
          className=" cursor-pointer"
          style={{
            pointerEvents: "all",
          }}
          onPointerDown={(e) => {
            editor.createShapes([
              {
                type: "star",
                props: {
                  points: 5,
                  w: 100,
                  h: 100,
                },
              },
            ]);
          }}
        >
          BBBBBBBB
        </div>
        <div>assssssssssssssssssssssssssssssssssssssssssssssssssss</div>
      </div>
      // <svg width={bounds.width} height={bounds.height}>
      //   <polygon
      //     points="50,15 61,35 82,35 67,50 73,70 50,58 27,70 33,50 18,35 39,35"
      //     fill="yellow"
      //     stroke="black"
      //     strokeWidth={2}
      //   />
      // </svg>
    );
  }

  onEnterEditMode(shape: StarShape) {
    console.log(shape, 98789);
  }

  // 形状边界框
  override indicator(shape: StarShape) {
    return (
      <rect
        className="ttttzzzzz"
        width={shape.props.w}
        height={shape.props.h}
        rx={8}
        ry={8}
      />
    );
  }

  // 标志（可选）
  // override flags = TLShapeUtilFlag.Default
}
