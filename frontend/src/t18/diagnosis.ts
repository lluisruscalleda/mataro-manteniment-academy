import type { Evidence, Incident, Verdict } from "./cases";

export type Review = {
  readonly inspected: readonly Evidence[];
  readonly answer: Verdict | null;
};

export const initialReview: Review = { inspected: [], answer: null };

export type Action =
  | { type: "inspect"; point: Evidence }
  | { type: "decide"; choice: Verdict }
  | { type: "reset" };

export function complete(incident: Incident, review: Review): boolean {
  return incident.route.every(point => review.inspected.includes(point));
}

export function reviewIncident(incident: Incident, review: Review, action: Action): Review {
  switch (action.type) {
    case "reset":
      return initialReview;
    case "inspect":
      if (!incident.route.includes(action.point)) return review;
      return {
        ...review,
        inspected: [...review.inspected.filter(point => point !== action.point), action.point],
      };
    case "decide":
      if (!complete(incident, review) || !incident.choices.includes(action.choice)) return review;
      return { ...review, answer: action.choice };
  }
}
