import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { expect, it } from "vitest";
import { LabelGame } from "../../src/features/bones/LabelGame";
import { regions } from "../../src/features/bones/regionData";
it("permite completarea tuturor regiunilor și păstrează rundele la revenire", () => {
  localStorage.clear();
  render(
    <MemoryRouter>
      <LabelGame />
    </MemoryRouter>,
  );
  for (const r of regions) {
    fireEvent.click(screen.getByRole("button", { name: r.title, exact: true }));
    const rounds = r.labels.length > 6 ? 2 : 1;
    for (let round = 0; round < rounds; round++) {
      fireEvent.click(
        screen.getByRole("button", { name: `Runda ${round + 1}`, exact: true }),
      );
      r.labels
        .slice(round * 4, rounds === 2 ? (round + 1) * 4 : 6)
        .forEach((label, j) => {
          fireEvent.click(
            screen.getByRole("button", { name: label.label, exact: true }),
          );
          fireEvent.click(
            screen.getByRole("button", {
              name: `Reperul ${round * 4 + j + 1}`,
              exact: true,
            }),
          );
        });
    }
  }
  expect(
    screen.getByText("Felicitări! Ai identificat toate regiunile."),
  ).toBeInTheDocument();
});
