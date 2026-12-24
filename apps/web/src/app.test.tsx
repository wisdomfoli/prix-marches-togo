// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeAll, expect, test } from "vitest";
import { App } from "./app";

beforeAll(() => {
  // jsdom ne fournit pas ResizeObserver, dont Recharts a besoin.
  globalThis.ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
});

afterEach(cleanup);

test("changer de produit met à jour la phrase principale", async () => {
  render(<App />);
  expect(screen.getByText(/Le kilo de maïs coûte en moyenne/)).toBeTruthy();
  await userEvent.click(screen.getByRole("radio", { name: "Haricot" }));
  expect(screen.getByText(/Le kilo de haricot coûte en moyenne/)).toBeTruthy();
});

test("on compare trois marchés au maximum et on peut en retirer un", async () => {
  render(<App />);
  await userEvent.selectOptions(screen.getByLabelText("Ajouter un marché"), "Kpalimé");
  expect(screen.queryByLabelText("Ajouter un marché")).toBeNull();
  await userEvent.click(screen.getByRole("button", { name: "Retirer Akodésséwa" }));
  expect(screen.queryByRole("button", { name: "Retirer Akodésséwa" })).toBeNull();
  expect(screen.getByLabelText("Ajouter un marché")).toBeTruthy();
});

test("le classement montre tous les marchés sur demande", async () => {
  render(<App />);
  expect(screen.getByText("Les moins chers")).toBeTruthy();
  await userEvent.click(screen.getByRole("button", { name: /^Voir les \d+ marchés$/ }));
  expect(screen.getByText("Du moins cher au plus cher")).toBeTruthy();
});
