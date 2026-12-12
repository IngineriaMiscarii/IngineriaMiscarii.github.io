export type MatchState = {
  placed: string[];
  lives: number;
  feedback: string;
  selected: string | null;
};
export const initialMatch = (): MatchState => ({
  placed: [],
  lives: 3,
  feedback: "Alege o piesă, apoi o destinație.",
  selected: null,
});
export function evaluateMatch(
  state: MatchState,
  target: string,
  unlimited: boolean,
  explanation: string,
  hint: string,
): MatchState {
  if (
    (!unlimited && state.lives === 0) ||
    !state.selected ||
    state.placed.includes(target) ||
    state.placed.includes(state.selected)
  )
    return state;
  if (state.selected === target)
    return {
      ...state,
      placed: [...state.placed, target],
      selected: null,
      feedback: `✓ Corect! ${explanation}`,
    };
  return {
    ...state,
    lives: unlimited ? state.lives : state.lives - 1,
    selected: null,
    feedback: `↻ Mai încearcă. ${hint}`,
  };
}
