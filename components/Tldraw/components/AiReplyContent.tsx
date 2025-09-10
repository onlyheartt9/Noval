import { Card, Input } from "@mui/material";
import { debounce } from "lodash";
import { useEffect, useRef, useState } from "react";
import {
  BaseBoxShapeUtil,
  Geometry2d,
  JsonObject,
  Rectangle2d,
  stopEventPropagation,
  TLShapeId,
  useEditor,
} from "tldraw";
// import type { ShapeProps } from './ShapeProps'
import { TLBaseShape } from "tldraw";
import { throttle } from "@/utils/throttle";
import { TldrawContainer } from "./TldrawContainer";
import { gsap } from "gsap";
// 定义 Shape 类型
export type ShapeProps = TLBaseShape<
  "ai-reply",
  {
    w: number;
    h: number;
    loading: boolean;
    printing: boolean;
    text: string;
    title: string;
  }
>;

function generateRandomId(prefix = "id") {
  return `${prefix}-${Math.random().toString(36).substr(2, 9)}`;
}

export class AiReplyContentShape extends BaseBoxShapeUtil<ShapeProps> {
  static override type = "ai-reply";
  static width = 400;
  override canEdit = () => false;
  override canSnap = () => true;
  override canBind = () => true;
  override canCrop = () => true;
  override canBeLaidOut = () => true;
  override isAspectRatioLocked = () => true; // 保持比例
  override canResize = () => true; // 允许调整大小
  // 默认属性
  override getDefaultProps(): ShapeProps["props"] {
    return {
      w: 400,
      h: 200,
      loading: true,
      printing: true,
      text: "",
      title: "",
    };
  }

  // 渲染方法
  override component(props: any) {
    const { id, type } = props;
    const { loading, printing, text, title } = props.props;
    const editor = useEditor();
    const [contentId] = useState(generateRandomId("ai-reply"));
    const [containerId] = useState(generateRandomId("ai-reply-container"));

    const update = () => {
      const dom = document.getElementById(containerId);
      editor.updateShape({
        id,
        type,
        props: {
          loading: false,
          w: props.props.w,
          h: dom?.offsetHeight,
          printing: false,
          title:props.props.title
        },
      });
      editor.setSelectedShapes([id]);
    };

    useEffect(() => {
      if (loading) {
        return;
      }

      const speed = 0.02;
      gsap.to(`#${contentId}`, {
        duration: printing ? text.length * speed : 0,
        text,
        onComplete() {
          if (printing) {
            update();
          }
        },
      });
    }, [printing, loading]);

    return (
      <TldrawContainer
        id={containerId}
        className=""
        loading={loading || printing}
      >
        <div>{title}</div>
        {loading && <div>loading</div>}
        <div id={contentId} className="w-full break-words"></div>
      </TldrawContainer>
    );
  }

  // 形状边界框
  override indicator(shape: ShapeProps) {
    if (shape.props.loading || shape.props.printing) {
      return null;
    }
    return <rect width={shape.props.w} height={shape.props.h} rx={8} ry={8} />;
  }

  // 标志（可选）
  // override flags = TLShapeUtilFlag.Default
}
