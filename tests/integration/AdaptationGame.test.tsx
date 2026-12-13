import { expect, it } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { AdaptationGame } from "../../src/features/adaptations/AdaptationGame";
import {
  animals,
  locomotions,
} from "../../src/features/adaptations/animalData";
it("finalizează ambele runde și păstrează realizarea la reluare", () => {
  localStorage.clear();
  render(
    <MemoryRouter initialEntries={["/adaptari/acvatic/joc"]}>
      <Routes>
        <Route path="/adaptari/:mediu/joc" element={<AdaptationGame />} />
      </Routes>
    </MemoryRouter>,
  );
  for (let i = 0; i < 10; i++) {
    const name = screen.getByRole("heading", { level: 2 }).textContent;
    const animal = animals.find((a) => a.name === name)!;
    const next = screen.getByRole("button", {
      name:
        i === 9
          ? "Vezi rezultatul"
          : i === 4
            ? "Începe runda a doua"
            : "Următorul animal",
    });
    fireEvent.click(
      screen.getByRole("button", {
        name: locomotions[animal.locomotion],
        exact: true,
      }),
    );
    expect(next).toBeDisabled();
    fireEvent.click(
      screen.getByRole("button", { name: animal.adaptation, exact: true }),
    );
    fireEvent.click(next);
  }
  expect(
    screen.getByText("20/20 asocieri corecte din prima încercare."),
  ).toBeVisible();
  fireEvent.click(screen.getByRole("button", { name: "Reîncearcă jocul" }));
  expect(screen.getByText(/Runda 1 din 2 · Animalul 1/)).toBeVisible();
  expect(JSON.parse(localStorage.getItem("biomotion.adaptations.v1")!)).toEqual(
    ["acvatic"],
  );
});
