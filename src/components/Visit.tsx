import { type FormEvent } from "react";
import "./Visit.css";

export default function Visit() {
  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
  }

  return (
    <section className="visit" id="visit">
      <div className="visit__card">
        <div>
          <p className="eyebrow">Come sit</p>
          <h2>Book a morning in the studio</h2>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Leave a
            note and we will pretend this form is wired up.
          </p>
        </div>

        <form className="visit__form" onSubmit={onSubmit}>
          <label>
            Name
            <input type="text" name="name" placeholder="Ada Lovelace" />
          </label>
          <label>
            Email
            <input type="email" name="email" placeholder="ada@placeholder.com" />
          </label>
          <label className="visit__full">
            What are you looking for?
            <textarea
              name="note"
              rows={4}
              placeholder="A table for four, a pair of bowls, a quiet hour..."
            />
          </label>
          <button className="btn btn-primary visit__submit" type="submit">
            Request a sitting
          </button>
        </form>
      </div>
    </section>
  );
}
