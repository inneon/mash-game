import { render, screen } from "@testing-library/vue";
import { describe, it, expect } from "vitest";
import App from "./App.vue";

describe("App.vue", () => {
  it("renders the a heading", () => {
    render(App);
    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading.textContent).toBe("Vite + Vue");
  });
});
