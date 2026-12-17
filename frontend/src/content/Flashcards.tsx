import { useEffect, useState } from "react";
import { cards as deck, type Card } from "./catalog";
import { reviewCard, useProgress } from "../progress/store";

export function DailyReview() {
  const { reviews } = useProgress();
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 30_000);
    return () => window.clearInterval(timer);
  }, []);
  const due = deck.filter(card => (reviews[card.id]?.due ?? 0) <= now)
    .sort((a, b) => (reviews[a.id]?.due ?? Infinity) - (reviews[b.id]?.due ?? Infinity));
  return <article className="study-page">
    <h1>Repàs espaiat</h1>
    <p>Primer les targetes vençudes i després les noves. Si te’n recordes, les tornaràs a veure al cap d’1, 3, 7, 14 i 30 dies. Si et costen, les recuperaràs en 10 minuts. Tres encerts seguits indiquen domini.</p>
    {due.length ? <Flashcards cards={due} scheduled /> : <p>Estàs al dia. Pots practicar lliurement a cada lliçó.</p>}
  </article>;
}

export function Flashcards({ cards, scheduled = false }: { cards: Card[]; scheduled?: boolean }) {
  const [index, setIndex] = useState(0);
  const [revealed, reveal] = useState("");
  const { reviews } = useProgress();
  if (cards.length === 0) return null;
  const card = cards[index % cards.length];
  const showBack = revealed === card.id;
  const review = reviews[card.id];
  function grade(known: boolean) {
    reviewCard(card.id, known);
    reveal("");
    setIndex(scheduled ? 0 : (index + 1) % cards.length);
  }

  return (
    <section className="mt-10 border-t border-line pt-8" aria-labelledby="cards-heading">
      <h2 id="cards-heading" className="font-serif text-2xl text-pine-dark">
        Flashcards
      </h2>
      <button
        type="button"
        className="mt-4 min-h-36 w-full border border-line bg-panel p-6 text-left"
        onClick={() => reveal(showBack ? "" : card.id)}
      >
        <span className="text-sm text-pine">{showBack ? "Resposta" : "Mostra la resposta"}</span>
        <span className="block mt-3 font-serif text-xl">{showBack ? card.back : card.front}</span>
      </button>
      {review && <p>Encerts seguits: {review.streak}. Proper repàs: {new Date(review.due).toLocaleString("ca-ES")}.</p>}
      {showBack && <div className="actions mt-3">
        <button onClick={() => grade(false)}>Em costa</button>
        <button className="action" onClick={() => grade(true)}>Ho recordo</button>
      </div>}
      <div className="mt-3 flex flex-wrap gap-3">
        <button
          type="button"
          className="border border-line px-3 py-2"
          onClick={() => {
            reveal("");
            setIndex((value) => (value - 1 + cards.length) % cards.length);
          }}
        >
          Anterior
        </button>
        <button
          type="button"
          className="border border-line px-3 py-2"
          onClick={() => {
            reveal("");
            setIndex((value) => (value + 1) % cards.length);
          }}
        >
          Següent
        </button>
        <span className="self-center text-sm">
          {index + 1} / {cards.length}
        </span>
      </div>
    </section>
  );
}
