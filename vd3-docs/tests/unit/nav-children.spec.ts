import { describe, expect, it } from "vitest";
import { flattenNav, nav } from "@/nav";
import { buildRoutes } from "@/router";

describe("nav without canvas packages", () => {
  it("does not list cbun, charts, or flowchart", () => {
    expect(nav.pages.find((p) => p.id === "cbun")).toBeUndefined();
    const flatRoutes = flattenNav(nav).map((s) => s.route);
    expect(flatRoutes).not.toContain("/cbun");
    expect(flatRoutes).not.toContain("/canvas/charts");
    expect(flatRoutes).not.toContain("/canvas/flowchart");
    expect(flatRoutes).toContain("/core/golden-sections");
  });

  it("does not emit canvas routes", () => {
    const routes = buildRoutes();
    expect(routes.some((r) => r.path === "/cbun")).toBe(false);
    expect(routes.some((r) => r.path === "/canvas/charts")).toBe(false);
    expect(routes.some((r) => r.path === "/canvas/flowchart")).toBe(false);
  });
});
