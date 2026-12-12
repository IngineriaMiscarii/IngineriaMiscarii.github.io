import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, expect, it } from "vitest";
import { SimulatorPage } from "../../src/features/muscles/SimulatorPage";
import { joints } from "../../src/features/muscles/jointData";
beforeEach(() => localStorage.clear());
it("termină toate articulațiile, recunoaște răspunsul greșit și rezolvă matematica", () => {
  render(
    <MemoryRouter>
      <SimulatorPage />
    </MemoryRouter>,
  );
  for (const joint of joints) {
    fireEvent.click(
      screen.getByRole("button", { name: joint.title, exact: true }),
    );
    fireEvent.click(
      screen.getByRole("button", {
        name: joint.options[(joint.correct + 1) % 3],
        exact: true,
      }),
    );
    expect(screen.getByText(/^↻ Mai încearcă/)).toBeInTheDocument();
    fireEvent.click(
      screen.getByRole("button", {
        name: joint.options[joint.correct],
        exact: true,
      }),
    );
    for (const action of joint.actions)
      fireEvent.click(
        screen.getByRole("button", { name: action, exact: true }),
      );
    expect(
      screen.getByText(
        "✓ Articulație completată. Poți continua să experimentezi.",
      ),
    ).toBeInTheDocument();
  }
  fireEvent.change(
    screen.getByRole("spinbutton", { name: "Variația în grade" }),
    { target: { value: "90" } },
  );
  fireEvent.click(screen.getByRole("button", { name: "Verifică variația" }));
  expect(
    screen.getByText(
      "Laborator încheiat! Ai explorat toate cele patru articulații.",
    ),
  ).toBeInTheDocument();
});
it("glisorul și resetul actualizează poziția fără a completa predicția", () => {
  render(
    <MemoryRouter>
      <SimulatorPage />
    </MemoryRouter>,
  );
  const slider = screen.getByRole("slider");
  fireEvent.change(slider, { target: { value: "45" } });
  expect(slider).toHaveValue("45");
  expect(screen.getByText(/O poziție statică nu măsoară/)).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Reset", exact: true }));
  expect(slider).toHaveValue("0");
  expect(screen.getByText(/ambele mișcări explorate 0\/2/)).toBeInTheDocument();
});
it("acceptă variația negativă la comparația unghiurilor", () => {
  render(
    <MemoryRouter>
      <SimulatorPage />
    </MemoryRouter>,
  );
  fireEvent.change(screen.getByRole("combobox", { name: "Unghi inițial" }), {
    target: { value: "90" },
  });
  fireEvent.change(screen.getByRole("combobox", { name: "Unghi final" }), {
    target: { value: "45" },
  });
  fireEvent.change(screen.getByRole("spinbutton"), {
    target: { value: "-45" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Verifică variația" }));
  expect(screen.getByText("✓ Corect: 45° − 90° = -45°.")).toBeInTheDocument();
});
