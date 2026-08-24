import "./Collections.css";

const pieces = [
  {
    title: "Amber bowl",
    meta: "Stoneware · 24cm",
    image:
      "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Hearth lantern",
    meta: "Blown glass · brass",
    image:
      "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Clay carafe",
    meta: "Terracotta · unglazed",
    image:
      "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Linen throw",
    meta: "Saffron weave",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=80",
  },
];

export default function Collections() {
  return (
    <section className="section collections" id="collections">
      <div className="section-head">
        <div>
          <p className="eyebrow">Seasonal edit</p>
          <h2>Objects for the long afternoon</h2>
        </div>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </p>
      </div>

      <div className="collections__grid">
        {pieces.map((piece, index) => (
          <article className="card" key={piece.title} style={{ animationDelay: `${index * 80}ms` }}>
            <div className="card__media">
              <img src={piece.image} alt={piece.title} />
            </div>
            <div className="card__meta">
              <h3>{piece.title}</h3>
              <span>{piece.meta}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
