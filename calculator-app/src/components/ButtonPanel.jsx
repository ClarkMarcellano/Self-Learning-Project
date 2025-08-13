import Button from "./Button";

function ButtonPanel({ onButtonClick, onClear, onCalculate }) {
  const items = [
    { label: "C", className: "operator span-2-col" },
    { label: "/", className: "operator" },
    { label: "*", className: "operator" },

    { label: "7" },
    { label: "8" },
    { label: "9" },
    { label: "-", className: "operator" },

    { label: "4" },
    { label: "5" },
    { label: "6" },
    { label: "+", className: "operator" },

    { label: "1" },
    { label: "2" },
    { label: "3" },
    { label: "=", className: "operator equals span-2-row" },

    { label: "0", className: "span-2-col" },
    { label: "." }
  ];

  const handle = (lbl) => {
    if (lbl === "C") return onClear();
    if (lbl === "=") return onCalculate();
    return onButtonClick(lbl);
  };

  return (
    <div className="buttons">
      {items.map((item, idx) => (
        <Button
          key={`${item.label}-${idx}`}
          label={item.label}
          onClick={handle}
          className={item.className || ""}
        />
      ))}
    </div>
  );
}

export default ButtonPanel;
