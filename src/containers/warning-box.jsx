import React from "react";

// A yellow box for a short notice, in the yellow of the Message box, e.g.
// <WarningBox>No results to display.</WarningBox>. `className` and `style` go on the box.
export default function WarningBox(props) {
  const { children, className, style } = props;
  return (
    <>
      <div
        className={`warning-box${className ? ` ${className}` : ""}`}
        style={style}
      >
        {children}
      </div>
      <style jsx>{`
        .warning-box {
          background-color: #f2f5a9;
          padding: 18px 16px;
          border-radius: 6px;
          box-shadow: 1px 2px 3px 0px #a9a9a9;
          font-family: "TeachableSans-SemiBold";
        }
      `}</style>
    </>
  );
}
