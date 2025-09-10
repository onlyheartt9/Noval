import { useCallback, useEffect, useState } from "react";
import { JSX } from "react/jsx-runtime";
import {
  TextShapeUtil,
  TLTextShape,
  TLBaseShape,
  TLTextShapeProps,
  useDefaultColorTheme,
  TLShapeId,
  RichTextLabel,
  useEditor,
  Rectangle2d,
  TLGeometryOpts,
} from "tldraw";

// 定义 Shape 类型
export type StarShape = TLBaseShape<
  "text",
  TLTextShapeProps & { points: number; h: number }
>;

export const FONT_SIZES = {
  s: 18,
  m: 24,
  l: 36,
  xl: 44,
};
export const TEXT_PROPS = {
  lineHeight: 1.35,
  fontWeight: "normal",
  fontVariant: "normal",
  fontStyle: "normal",
  padding: "0px",
};

export class CustomTextShape extends TextShapeUtil {
  static override type = "text" as const;
  canResize(_shape: TLTextShape): boolean {
    return true;
  }

  override component(shape: StarShape): JSX.Element {
    const editor = useEditor();
    const {
      id,
      props: { font, size, richText, color, scale, textAlign },
    } = shape;
    const { width, height } = this.getMinDimensions(shape);
    const isSelected = shape.id === this.editor.getOnlySelectedShapeId();
    const handleKeyDown = useTextShapeKeydownHandler(id);

    // useEffect(() => {
    //   editor.on("event", update);
    //   return () => {
    //     editor.off("update", update as any);
    //   };
    // }, []);
    useEffect(() => {}, []);
    return (
      <div
        id={id}
        className="bg-white rounded-lg pointer-events-auto px-[12px] py-[16px] w-fit h-fit"
        style={{
          transform: `scale(${scale})`,
          transformOrigin: "top left",
        }}
      >
        {/* <div contentEditable role="textbox"></div> */}
        <RichTextLabel
          shapeId={id}
          classNamePrefix="tl-text-shape"
          type="text"
          font={font}
          fontSize={FONT_SIZES[size]}
          lineHeight={TEXT_PROPS.lineHeight}
          align={textAlign}
          verticalAlign="middle"
          richText={richText}
          labelColor={""}
          isSelected={isSelected}
          textWidth={width}
          textHeight={height}
          wrap
          //@ts-ignore
          onKeyDown={(...e) => {
            handleKeyDown(...e);
          }}
        />
      </div>
    );
  }

  override getMinDimensions(shape: TLTextShape) {
    return super.getMinDimensions(shape);
  }

  override getGeometry(shape: TLTextShape, opts: TLGeometryOpts): Rectangle2d {
    const vec = super.getGeometry(shape, opts);
    // const w = Math.max(vec.w+24*shape.props.scale,200)
    const w = vec.w + 24 * shape.props.scale;
    const h = vec.h + 32 * shape.props.scale;
    vec.w = w;
    vec.h = h;
    vec.points[1].x = w;
    vec.points[2].x = w;
    vec.points[2].y = h;
    vec.points[3].y = h;
    return vec;
  }

  override indicator(shape: any): any {
    const rect = this.getGeometry(shape, undefined as any);

    const width = rect.w;
    const height = rect.h;
    return (
      <rect
        width={width}
        height={height}
        rx={8}
        ry={8}
      />
    );
  }
}
function useTextShapeKeydownHandler(id: TLShapeId) {
  const editor = useEditor();

  return useCallback(
    (e: KeyboardEvent) => {
      if (editor.getEditingShapeId() !== id) return;

      switch (e.key) {
        case "Enter": {
          if (e.ctrlKey || e.metaKey) {
            editor.complete();
          }
          break;
        }
      }
    },
    [editor, id]
  );
}
