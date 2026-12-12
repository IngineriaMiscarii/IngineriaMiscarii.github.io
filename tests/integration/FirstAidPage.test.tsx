import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { it, expect } from "vitest";
import { FirstAidPage } from "../../src/features/hygiene/FirstAidPage";
import { aidItems, safetyActions } from "../../src/features/hygiene/injuryData";
it("verifică omisiuni, explică pericolul imediat și permite corectarea cazului", () => {
  localStorage.clear();
  render(
    <MemoryRouter initialEntries={["/igiena/trusa?caz=sprain"]}>
      <FirstAidPage />
    </MemoryRouter>,
  );
  expect(
    screen.getByRole("button", { name: aidItems[0].label, exact: true }),
  ).toBeDisabled();
  fireEvent.click(screen.getByRole("button", { name: "Verifică alegerile" }));
  expect(screen.getByText(/Lipsește: Compresă rece/)).toBeInTheDocument();
  for (const a of safetyActions)
    fireEvent.click(
      screen.getByRole("checkbox", { name: a.label, exact: true }),
    );
  fireEvent.click(
    screen.getByRole("button", { name: "Unguent încălzitor", exact: true }),
  );
  expect(screen.getByText(/^⚠ Alegere nepotrivită/)).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Verifică alegerile" }));
  expect(
    screen.getByText("Revizuiește alegerile și încearcă din nou."),
  ).toBeInTheDocument();
  fireEvent.click(
    screen.getByRole("button", { name: "✓ Unguent încălzitor", exact: true }),
  );
  fireEvent.click(
    screen.getByRole("button", { name: aidItems[0].label, exact: true }),
  );
  fireEvent.click(screen.getByRole("button", { name: "Verifică alegerile" }));
  expect(
    screen.getByText(
      "Ai identificat cum să ceri ajutor și să protejezi colegul.",
    ),
  ).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Reîncepe cazul" }));
  expect(
    screen.getByRole("checkbox", { name: safetyActions[0].label }),
  ).not.toBeChecked();
});
