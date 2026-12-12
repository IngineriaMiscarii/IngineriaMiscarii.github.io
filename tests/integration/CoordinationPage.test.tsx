import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { expect, it } from "vitest";
import { CoordinationPage } from "../../src/features/muscles/CoordinationPage";
import { coordinationQuestion } from "../../src/features/muscles/muscleTypesData";
it("cere toți pașii și răspunsul corect, apoi permite reluarea fără pierderea rezultatului", () => {
  localStorage.clear();
  render(
    <MemoryRouter>
      <CoordinationPage />
    </MemoryRouter>,
  );
  fireEvent.click(
    screen.getByRole("button", {
      name: coordinationQuestion.options[0],
      exact: true,
    }),
  );
  expect(screen.queryByText(/^Circuit încheiat/)).not.toBeInTheDocument();
  for (let i = 0; i < 4; i++)
    fireEvent.click(screen.getByRole("button", { name: "Pasul următor" }));
  expect(screen.getByText(/^Circuit încheiat/)).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Pasul următor" })).toBeDisabled();
  fireEvent.click(screen.getByRole("button", { name: "Reia secvența" }));
  expect(screen.getByText(/1\/5 pași explorați/)).toBeInTheDocument();
  expect(screen.getByText(/^Circuit încheiat/)).toBeInTheDocument();
});
