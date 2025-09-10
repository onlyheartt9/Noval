import { createShapeId, Editor, TLShape } from "tldraw";
import { AiReplyContentShape } from "./AiReplyContent";


const SHAPE_MAP = {
  [AiReplyContentShape.type]: {
    width: AiReplyContentShape.width,
  },
};

export const zoomToShape = (editor, id) => {
  const shape = editor.getShape(id);
  if (!shape) {
    return;
  }
  const bounds = editor.getShapePageBounds(shape);
  if (!bounds) {
    return;
  }
  // const speed = editor.user.getAnimationSpeed()
  editor.user.getAnimationSpeed = () => {
    return 3;
  };
  editor.zoomToBounds(bounds, {
    // targetZoom: 1, // 目标缩放（可选）
    immediate: false,
    force: true,
    animation: { duration: 2000, easing: (t) => t * t },
    inset: 320, // 视图边缘留白
  });
};

export const getEmptyPosition = (editor, config) => {
  const { position, margin, parentId, shapeWidth } = config;
  // 如果
  if (parentId) {
    console.log(6666666, parentId);
    const parentShape = editor.getShape(parentId);
    const rightShapes = getShapesOnTheRightOf(editor, parentId);
    console.log(rightShapes.length);
    editor.nudgeShapes(rightShapes, { x: shapeWidth + margin * 2, y: 0 });
    const bounds = editor.getShapePageBounds(parentShape);
    return { x: bounds.x + bounds.w + margin, y: bounds.y };
  }
  // return
  const shapes = editor.getShapesAtPoint(position, { margin: 20 });
  if (shapes.length > 0) {
    return getEmptyPosition(editor, {
      ...config,
      position: { x: position.x, y: position.y + margin },
    });
  }
  return position;
};

export function getShapesOnTheRightOf(
  editor,
  targetShapeId: string
): TLShape[] {
  const targetBounds = editor.getShapePageBounds(targetShapeId);
  if (!targetBounds) return [];

  const targetRight = targetBounds.x;

  const shapes = editor.getCurrentPageShapes();

  const rightShapes = shapes.filter((shape) => {
    // 排除自己
    if (shape.id === targetShapeId) return false;

    const bounds = editor.getShapePageBounds(shape);
    if (!bounds) return false;

    // 判断是否在目标的右侧
    return bounds.x > targetRight;
  });

  return rightShapes;
}

export function getRightmostShape(editor, shapes: TLShape[]): TLShape | null {
  let rightmost: TLShape | null = null;
  let maxRight = -Infinity;

  for (const shape of shapes) {
    const bounds = editor.getShapePageBounds(shape.id);
    if (!bounds) continue;

    const shapeRight = bounds.x + bounds.w;
    if (shapeRight > maxRight) {
      maxRight = shapeRight;
      rightmost = shape;
    }
  }

  return rightmost;
}


export function createShape(editor: Editor, config) {
  const shapes = editor.getSelectedShapes();
  const currentShape = getRightmostShape(editor, shapes);
  const screenCenter = editor.getViewportScreenCenter();
  const pageCenter = editor.screenToPage(screenCenter);
  const position = getEmptyPosition(editor, {
    position: { x: pageCenter.x, y: pageCenter.y },
    margin: 10,
    parentId: currentShape?.id,
    shapeWidth: SHAPE_MAP[config.type]?.width ?? 300,
  });

  // return;
  const id = createShapeId();
  editor.createShapes([
    {
      id,
      type: config.type,
      x: position.x,
      y: position.y,
      props: config?.props,
    },
  ]);
  zoomToShape(editor, id);
  return {
    id,
    update: (props) => {
      editor.updateShape({
        id,
        type: config.type,
        props,
      });
    },
  };
}
