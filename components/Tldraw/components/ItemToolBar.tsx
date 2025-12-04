import { useEvent } from "@/utils/ImEvent";
import { useEffect, useState } from "react";
import { useEditor, useValue } from "tldraw";
import { TldrawCard } from "./TldrarwCard";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import { Icon } from "@mui/material";

export const ItemToolBar = () => {
  const editor = useEditor();
  const { selectionBounds, isPointerUp, position, selectedShapeIds } =
    usePosition();
  const onDelete = () => {
    editor.deleteShapes(selectedShapeIds);
  };
  return (
    <>
      {selectionBounds && isPointerUp && (
        <TldrawCard
          className=" absolute translate-y-[-100%] h-[48px] flex items-center px-[12px]"
          style={{ left: position.left, top: position.top - 6 }}
        >
          {/* 555 */}
          <DeleteOutlineIcon
            className=" cursor-pointer"
            onClick={onDelete}
          ></DeleteOutlineIcon>
          {/* 456 */}
        </TldrawCard>
      )}
    </>
  );
};

const usePosition = () => {
  const editor = useEditor();
  const [isPointerUp, setPointerup] = useState(true);
  const camera = useValue("camera", () => editor.getCamera(), [editor]);
  const [position, setPosition] = useState({ left: 0, top: 0 });
  const selectedShapeIds = useValue(
    "selected shape ids",
    () => editor.getSelectedShapeIds(),
    [editor]
  );

  // 实时获取选区边界（多选框的位置信息）
  const selectionBounds = useValue(
    "selection bounds",
    () => {
      const bounds = editor.getSelectionPageBounds();
      if (!bounds) {
        return null;
      }
      // 将 page 坐标转换为 screen 坐标
      const topLeft = editor.pageToScreen({ x: bounds.x, y: bounds.y });

      const left = topLeft.x;
      const top = topLeft.y;
      return { left, top };
    },
    [editor, camera]
  );

  useEffect(() => {
    if (!selectionBounds) {
      return;
    }

    const rect = document
      .getElementById("tldraw-board")
      ?.getBoundingClientRect();
    if (!rect) {
      return;
    }
    const { left, top } = selectionBounds;
    setPosition({ left: left - rect.x, top: top - rect.y });
  }, [selectionBounds]);

  useEvent(
    "onPointerUp",
    () => {
      setPointerup(true);
    },
    []
  );
  useEvent(
    "onPointerDown",
    () => {
      setPointerup(false);
    },
    []
  );
  return { isPointerUp, position, selectedShapeIds, selectionBounds };
};
