import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { injuries, type InjuryCase } from "./injuryData";
export function shuffleCases(random = Math.random) {
  const result = [...injuries];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
export function useInjuryCases() {
  const [params] = useSearchParams();
  const [session, setSession] = useState(() => {
    const requested = injuries.find((i) => i.id === params.get("caz"));
    const shuffled = shuffleCases();
    return {
      deck: requested
        ? [requested, ...shuffled.filter((i) => i.id !== requested.id)]
        : shuffled,
      index: 0,
      round: 0,
    };
  });
  const injury = session.deck[session.index];
  function next() {
    setSession((s) => {
      if (s.index < 2) return { ...s, index: s.index + 1 };
      const deck = shuffleCases();
      if (deck[0].id === s.deck[2].id) [deck[0], deck[1]] = [deck[1], deck[0]];
      return { deck, index: 0, round: s.round + 1 };
    });
  }
  return {
    injury: injury as InjuryCase,
    next,
    caseNumber: session.index + 1,
    sessionKey: `${session.round}.${injury.id}`,
  };
}
