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

test("changer de produit met à jour la liste des marchés", async () => {
  render(<App />);
  expect(screen.getByRole("heading", { name: "Maïs : les prix par marché" })).toBeTruthy();
  await userEvent.click(screen.getByRole("radio", { name: "Haricot" }));
  expect(screen.getByRole("heading", { name: "Haricot : les prix par marché" })).toBeTruthy();
});

test("un clic sur la carte ajoute le marché au graphique, un second clic le retire", async () => {
  render(<App />);
  const kpalime = screen.getByRole("button", { name: /^Kpalimé, .* le kilo$/ });
  await userEvent.click(kpalime);
  expect(screen.getByRole("button", { name: "Retirer Kpalimé du graphique" })).toBeTruthy();
  await userEvent.click(kpalime);
  expect(screen.queryByRole("button", { name: "Retirer Kpalimé du graphique" })).toBeNull();
});

test("un quatrième marché remplace le dernier", async () => {
  render(<App />);
  await userEvent.click(screen.getByRole("button", { name: /^Kpalimé, / }));
  await userEvent.click(screen.getByRole("button", { name: /^Bassar, / }));
  expect(screen.getAllByRole("button", { name: /^Retirer / })).toHaveLength(3);
  expect(screen.queryByRole("button", { name: "Retirer Kpalimé du graphique" })).toBeNull();
});
