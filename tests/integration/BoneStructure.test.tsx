import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { expect, it } from "vitest";
import { BoneStructurePage } from "../../src/features/bones/BoneStructurePage";
import { structures } from "../../src/features/bones/structureData";
it("explorează hotspoturi și termină asocierea structură–rol", () => {
  render(
    <MemoryRouter>
      <BoneStructurePage />
    </MemoryRouter>,
  );
  fireEvent.click(
    screen.getByRole("button", { name: "3. Țesut osos spongios", exact: true }),
  );
  expect(
    screen.getByRole("heading", { name: "Țesut osos spongios" }),
  ).toBeInTheDocument();
  const game = within(
    screen.getByRole("region", { name: "Asociază structura cu rolul" }),
  );
  structures.forEach((s, i) => {
    fireEvent.click(game.getByRole("button", { name: s.label, exact: true }));
    fireEvent.click(
      game.getByRole("button", { name: `Rolul ${i + 1}: ${s.role}` }),
    );
  });
  expect(
    game.getByText("Felicitări! Ai completat activitatea!"),
  ).toBeInTheDocument();
});
