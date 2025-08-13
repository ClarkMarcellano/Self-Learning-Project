import { useMemo } from "react";

function Screen({ value }) {
  const text = value || "0";

  // font size on screen scales down after 9 characters
  const fontSize = useMemo(() => {
    const len = text.length;
    if (len <= 9) return "2.2rem";
    if (len <= 13) return "1.8rem";
    if (len <= 18) return "1.4rem";
    return "1.1rem";
  }, [text]);

  return (
    <div className="display" style={{ fontSize }} title={text}>
      {text}
    </div>
  );
}
export default Screen;
