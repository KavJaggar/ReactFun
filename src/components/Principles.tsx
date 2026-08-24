import "./Principles.css";

const principles = [
  {
    num: "01",
    title: "Material first",
    copy: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. We start with clay, timber, and cloth that already feel like home.",
  },
  {
    num: "02",
    title: "Warmth as a system",
    copy: "Ut enim ad minim veniam, quis nostrud exercitation. Color, shadow, and texture are designed as one palette — never as afterthoughts.",
  },
  {
    num: "03",
    title: "Quiet function",
    copy: "Duis aute irure dolor in reprehenderit in voluptate. Every piece should disappear into a morning ritual until you reach for it.",
  },
];

export default function Principles() {
  return (
    <section className="principles">
      <div className="principles__inner">
        {principles.map((item) => (
          <article key={item.num}>
            <span>{item.num}</span>
            <h3>{item.title}</h3>
            <p>{item.copy}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
