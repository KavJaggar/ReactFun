import "./Journal.css";

const notes = [
  {
    tag: "Studio notes",
    title: "Firing the saffron glaze",
    copy: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed vitae nisi at arcu gravida fermentum.",
    image:
      "https://images.unsplash.com/photo-1493106641511-1acd9383ea71?auto=format&fit=crop&w=1000&q=80",
  },
  {
    tag: "Rooms",
    title: "A table set for four",
    copy: "Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas.",
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1000&q=80",
  },
  {
    tag: "Light study",
    title: "When the walls turn honey",
    copy: "Mauris blandit aliquet elit, eget tincidunt nibh pulvinar a. Curabitur non nulla sit amet nisl tempus.",
    image:
      "https://images.unsplash.com/photo-1505691723518-36a5ac3b2d95?auto=format&fit=crop&w=1000&q=80",
  },
];

export default function Journal() {
  return (
    <section className="section journal" id="journal">
      <div className="section-head">
        <div>
          <p className="eyebrow">From the journal</p>
          <h2>Stories from the kiln</h2>
        </div>
        <p>
          Placeholder entries for layout practice — swap these for real essays,
          product notes, or process films later.
        </p>
      </div>

      <div className="journal__list">
        {notes.map((note) => (
          <article className="note" key={note.title}>
            <img src={note.image} alt="" />
            <div>
              <p className="eyebrow">{note.tag}</p>
              <h3>{note.title}</h3>
              <p>{note.copy}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
