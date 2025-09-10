import { classNames } from "@/utils/classNames";

export const TldrawCard = ({ children, className,style }) => {
  return (
    <div
      className={classNames(
        "border-[1px]  border-[rgba(32, 32, 32, 0.08)] bg-[#fff] rounded-[8px]",
        className
      )}
      style={{
        boxShadow:'rgba(32, 32, 32, 0.08) 0px 0px 12px 0px',
        ...style
      }}
    >
      {children}
    </div>
  );
};
