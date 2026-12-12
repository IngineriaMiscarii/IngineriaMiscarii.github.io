import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { SkeletonGame } from "../../src/features/bones/SkeletonGame";
import { bones } from "../../src/features/bones/boneData";
describe("Puzzle schelet", () => {
  it("poate fi terminat prin selectare și reînceput", () => {
    render(
      <MemoryRouter>
        <SkeletonGame />
      </MemoryRouter>,
    );
    bones.forEach((b, i) => {
      fireEvent.click(
        screen.getByRole("button", { name: b.label, exact: true }),
      );
      fireEvent.click(
        screen.getByRole("button", {
          name: `Destinația ${i + 1}: ${b.destination}`,
        }),
      );
    });
    expect(
      screen.getByText("Felicitări! Ai completat activitatea!"),
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Începe din nou" }));
    expect(screen.getByText("0 / 14 potriviri")).toBeInTheDocument();
    expect(screen.getByLabelText("3 vieți")).toBeInTheDocument();
  });
  it("blochează după trei greșeli și reface viețile", () => {
    render(
      <MemoryRouter>
        <SkeletonGame />
      </MemoryRouter>,
    );
    for (let i = 0; i < 3; i++) {
      fireEvent.click(
        screen.getByRole("button", { name: "Craniu", exact: true }),
      );
      fireEvent.click(
        screen.getByRole("button", { name: "Destinația 2: maxilar inferior" }),
      );
    }
    expect(screen.getByLabelText("0 vieți")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Craniu", exact: true }),
    ).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Începe din nou" }));
    expect(screen.getByLabelText("3 vieți")).toBeInTheDocument();
  });
});
