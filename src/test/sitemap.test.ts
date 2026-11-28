import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";
import { routeTree } from "@/routeTree.gen";
import { sitemapStaticPaths, sitemapXML } from "@/lib/sitemap";

describe("Public sitemap", () => {
  it("includes all public pages once and excludes the sitemap endpoint", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(sitemapStaticPaths(router)).toEqual(["/", "/guide"]);
  });

  it("uses the published origin and does not invent a lastmod date", () => {
    const document = new DOMParser().parseFromString(
      sitemapXML("https://ruya-spaces-and-finishes.lovable.app", [{ path: "/" }, { path: "/guide" }, { path: "/" }]),
      "application/xml",
    );
    expect([...document.querySelectorAll("loc")].map((node) => node.textContent)).toEqual([
      "https://ruya-spaces-and-finishes.lovable.app/",
      "https://ruya-spaces-and-finishes.lovable.app/guide",
    ]);
    expect(document.querySelectorAll("lastmod")).toHaveLength(0);
  });

  it("rejects section fragments rather than creating duplicate indexable pages", () => {
    expect(() => sitemapXML("https://ruya-spaces-and-finishes.lovable.app", [{ path: "/#paints" }])).toThrow("Invalid sitemap path");
  });
});