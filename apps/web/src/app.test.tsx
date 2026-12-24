import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { App } from "./app";

test("affiche le titre du projet", () => {
  expect(renderToStaticMarkup(<App />)).toContain("Prix des marchés du Togo");
});
