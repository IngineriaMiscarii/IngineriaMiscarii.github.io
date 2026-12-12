import {
  render,
  screen,
  fireEvent,
  renderHook,
  act,
} from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { it, expect } from "vitest";
import { SpinePage } from "../../src/features/hygiene/SpinePage";
import {
  spineForms,
  habits,
  specialistQuestion,
} from "../../src/features/hygiene/hygieneData";
import { useInjuryCases } from "../../src/features/hygiene/useInjuryCases";
it("completează doar după cele trei cadre și golește asocierile la restart", () => {
  localStorage.clear();
  render(
    <MemoryRouter>
      <SpinePage />
    </MemoryRouter>,
  );
  const first = screen.getByRole("combobox", {
    name: "Descriere pentru cardul A",
  });
  fireEvent.change(first, { target: { value: "lordosis" } });
  expect(screen.getByText(/^↻ Compară din nou/)).toBeInTheDocument();
  spineForms.forEach((f, i) =>
    fireEvent.change(
      screen.getByRole("combobox", {
        name: `Descriere pentru cardul ${String.fromCharCode(65 + i)}`,
      }),
      { target: { value: f.id } },
    ),
  );
  expect(
    screen.queryByText("Ai conectat observația cu alegerile de protecție!"),
  ).not.toBeInTheDocument();
  habits.forEach((h) =>
    fireEvent.click(
      screen.getByRole("button", { name: h.options[h.correct], exact: true }),
    ),
  );
  fireEvent.click(
    screen.getByRole("button", {
      name: specialistQuestion.options[1],
      exact: true,
    }),
  );
  expect(
    screen.getByText("Ai conectat observația cu alegerile de protecție!"),
  ).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Reîncepe asocierile" }));
  expect(first).toHaveValue("");
  expect(
    screen.getByRole("button", { name: habits[0].options[0], exact: true }),
  ).toHaveAttribute("aria-pressed", "false");
});
it("nu repetă cazurile în set sau la trecerea dintre seturi", () => {
  const { result } = renderHook(() => useInjuryCases(), {
    wrapper: MemoryRouter,
  });
  const ids = [result.current.injury.id];
  for (let i = 0; i < 2; i++) {
    act(() => result.current.next());
    ids.push(result.current.injury.id);
  }
  expect(new Set(ids).size).toBe(3);
  const last = result.current.injury.id;
  act(() => result.current.next());
  expect(result.current.injury.id).not.toBe(last);
  expect(result.current.caseNumber).toBe(1);
});
