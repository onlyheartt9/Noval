import { imEvent } from "@/utils/ImEvent";
import {
  StateNode,
  TLEventHandlers,
  TLPointerEventInfo,
  SelectTool,
  TLClickEventInfo,
  useEditor,
  TLStateNodeConstructor,
} from "tldraw";

export class MyCustomTool extends SelectTool {
  static override id = "select"; // 工具 ID
  
  getEditor() {
    return this.editor;
  }

  static override children(): TLStateNodeConstructor[] {
    let child = super.children();

    // const editor = this.prototype.getEditor();
    const pointing_canvas = child.filter(
      (item) => item.id === "pointing_canvas"
    )[0];
    const onEnter = pointing_canvas.prototype.onEnter
    pointing_canvas.prototype.onEnter = function (...e) {
      this.editor.cancelDoubleClick();
      onEnter.apply(this,e)
    };
    return child;
  }
  onPointerUp(info: TLPointerEventInfo): void {
    imEvent.trigger('onPointerUp')
  }
  onPointerDown(info: TLPointerEventInfo): void {
    imEvent.trigger('onPointerDown')
  }

  
}
