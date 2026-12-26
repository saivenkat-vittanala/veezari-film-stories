import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { sampleLinks } from "@/lib/site";
import { sitemapStaticPaths, sitemapXML } from "@/lib/sitemap";

function paths() {
  return sitemapStaticPaths(createRouter({ routeTree, context: { queryClient: new QueryClient() } }));
}

describe("Search discovery", () => {
  it("includes the five public business pages", () => {
    expect(paths()).toEqual(["/", "/about-us", "/blogs", "/contact-us", "/our-portfolio"]);
  });

  it("excludes preserved sample pages and the sitemap itself", () => {
    const included = paths();
    for (const { to } of sampleLinks) expect(included).not.toContain(to);
    expect(included).not.toContain("/sample-pages");
    expect(included).not.toContain("/sitemap.xml");
  });

  it("uses the public origin without invented modification dates", () => {
    const xml = sitemapXML("https://veezari-inc.com", paths().map((path) => ({ path })));
    const document = new DOMParser().parseFromString(xml, "application/xml");
    expect(document.querySelector("parsererror")).toBeNull();
    expect(Array.from(document.querySelectorAll("loc"), (node) => node.textContent)).toEqual([
      "https://veezari-inc.com/", "https://veezari-inc.com/about-us", "https://veezari-inc.com/blogs",
      "https://veezari-inc.com/contact-us", "https://veezari-inc.com/our-portfolio",
    ]);
    expect(document.querySelector("lastmod")).toBeNull();
  });
});