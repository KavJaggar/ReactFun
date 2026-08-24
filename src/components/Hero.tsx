import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__copy">
        <p className="eyebrow">Est. MMXXIV · Ojai, California</p>
        <h1>
          Rooms that hold
          <em> the last light</em>
        </h1>
        <p className="hero__lede">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. We shape
          clay, linen, and timber into objects meant to be lived with — slowly,
          and in warm rooms.
        </p>
        <div className="hero__actions">
          <a className="btn btn-primary" href="#collections">
            Explore the season
          </a>
          <a className="btn btn-ghost" href="#story">
            Our process
          </a>
        </div>
        <dl className="hero__stats">
          <div>
            <dt>Pieces in studio</dt>
            <dd>128</dd>
          </div>
          <div>
            <dt>Firing cycles</dt>
            <dd>42</dd>
          </div>
          <div>
            <dt>Hours of light</dt>
            <dd>∞</dd>
          </div>
        </dl>
      </div>

      <div className="hero__stage">
        <figure className="hero__frame">
          <img
            src="https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=1400&q=80"
            alt="Warm ceramic vessels on a wooden table"
          />
          <figcaption>
            <span>01 — Vessel study</span>
            <span>Stoneware · ash glaze</span>
          </figcaption>
        </figure>
        <div className="hero__float">
          <p>New drop</p>
          <strong>Saffron linen, autumn 26</strong>
        </div>
      </div>
    </section>
  );
}
