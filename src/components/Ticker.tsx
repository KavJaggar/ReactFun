import "./Ticker.css";

const items = [
  "Hand-thrown stoneware",
  "Late-day linens",
  "Olive-oil soaps",
  "Saffron glaze",
  "Walnut tables",
  "Quiet rooms",
];

export default function Ticker() {
  const loop = [...items, ...items];

  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker__track">
        {loop.map((item, index) => (
          <span key={`${item}-${index}`}>
            {item}
            <i />
          </span>
        ))}
      </div>
    </div>
  );
}
