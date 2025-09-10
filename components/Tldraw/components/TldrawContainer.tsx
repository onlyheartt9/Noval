import { classNames } from "@/utils/classNames";
import { stopEventPropagation } from "tldraw";

export const TldrawContainer = ({
  children,
  className = "",
  style = {},
  id = '',
  loading = true,
  onPointerDown=(e)=>{},
  ...props
}) => {
  return (
    <div
      id={id}
      className={classNames(
        "border-[1px]  border-[rgba(32, 32, 32, 0.08)] bg-[#fff] rounded-[8px]",
        !loading ? "w-full h-full " : "w-full h-fit",
        className
      )}
      style={{
        pointerEvents: "all",
        boxShadow: "rgba(32, 32, 32, 0.08) 0px 0px 12px 0px",
        ...style,
      }}
      onPointerDown={(e) => {
        if (loading) {
          stopEventPropagation(e);
        }
        onPointerDown&&onPointerDown(e)
      }}
      {...props}
    >
      {children}
    </div>
  );
};
