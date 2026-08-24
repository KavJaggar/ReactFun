import "./Story.css";

export default function Story() {
  return (
    <section className="story" id="story">
      <div className="story__panel">
        <p className="eyebrow">The atelier</p>
        <h2>Made beside an open window</h2>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer
          posuere erat a ante venenatis dapibus posuere velit aliquet. Donec
          ullamcorper nulla non metus auctor fringilla.
        </p>
        <p>
          Vestibulum id ligula porta felis euismod semper. Cras justo odio,
          dapibus ac facilisis in, egestas eget quam. Nullam quis risus eget
          urna mollis ornare vel eu leo.
        </p>
        <blockquote>
          “We keep the palette small so the room can do the talking.”
          <cite>— Placeholder name, studio lead</cite>
        </blockquote>
      </div>

      <div className="story__collage">
        <img
          className="story__img story__img--tall"
          src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=80"
          alt="Sunlit kitchen with warm wood and ceramics"
        />
        <img
          className="story__img story__img--wide"
          src="https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=900&q=80"
          alt="Warm interior with a linen sofa"
        />
        <div className="story__chip">
          <span>Open by appointment</span>
          <strong>Thu–Sun</strong>
        </div>
      </div>
    </section>
  );
}
