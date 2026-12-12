import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { it, expect } from "vitest";
import { BackpackPage } from "../../src/features/hygiene/BackpackPage";
import { backpackQuestion } from "../../src/features/hygiene/hygieneData";
it("compară patru configurații, revine la neutru și păstrează realizarea la reluare", () => {
  localStorage.clear();
  render(
    <MemoryRouter>
      <BackpackPage />
    </MemoryRouter>,
  );
  for (const name of ["Umărul stâng", "Umărul drept", "Ambii umeri"])
    fireEvent.click(screen.getByRole("button", { name, exact: true }));
  fireEvent.click(screen.getByRole("checkbox", { name: "Rucsac încărcat" }));
  fireEvent.click(
    screen.getByRole("button", { name: "Fără rucsac", exact: true }),
  );
  expect(
    screen.getByRole("img", { name: /Fără rucsac, poziție neutră/ }),
  ).toBeInTheDocument();
  fireEvent.click(
    screen.getByRole("button", {
      name: backpackQuestion.options[0],
      exact: true,
    }),
  );
  expect(
    screen.getByText("Ai explorat distribuția sarcinii!"),
  ).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Reîncepe explorarea" }));
  expect(
    screen.getByRole("checkbox", { name: "Rucsac încărcat" }),
  ).not.toBeChecked();
  expect(screen.getByText(/1\/4 poziții explorate/)).toBeInTheDocument();
  expect(
    screen.getByText("Ai explorat distribuția sarcinii!"),
  ).toBeInTheDocument();
});
