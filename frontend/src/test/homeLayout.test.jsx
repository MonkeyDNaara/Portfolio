import { screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";

import { homeLayout, homeProjects, MAX_FEATURED } from "../homeLayout.js";
import { mockApi, renderApp } from "./helpers.jsx";

const project = (id, featured) => ({
  id,
  title: `Project ${id}`,
  description: "A project.",
  title_de: null,
  description_de: null,
  repo_url: `https://github.com/MonkeyDNaara/p${id}`,
  live_url: null,
  techs: [],
  featured,
  is_published: true,
  image_version: null,
});

// `total` projects, the first `featured` of them marked as featured.
const makeList = (total, featured) =>
  Array.from({ length: total }, (_, i) => project(i + 1, i < featured));

describe("homeLayout", () => {
  it.each([
    [1, "project-grid cols-1"],
    [2, "project-grid cols-2"],
    [3, "bento"],
    [4, "project-grid cols-2"],
    [5, "project-grid"],
    [6, "project-grid"],
  ])("uses the right grid for %i cards", (count, className) => {
    expect(homeLayout(count)).toBe(className);
  });
});

describe("homeProjects", () => {
  it("keeps all featured projects up to the limit, in project order", () => {
    const shown = homeProjects(makeList(8, 4));
    expect(shown.map((p) => p.id)).toEqual([1, 2, 3, 4]);
  });

  it(`stops at ${MAX_FEATURED} featured projects`, () => {
    expect(homeProjects(makeList(9, 8))).toHaveLength(MAX_FEATURED);
  });

  it("falls back to the first three projects when none is featured", () => {
    const shown = homeProjects(makeList(5, 0));
    expect(shown.map((p) => p.id)).toEqual([1, 2, 3]);
  });
});

describe("home page", () => {
  beforeEach(() => {
    mockApi(makeList(6, 4));
  });

  it("shows all four featured projects in a 2x2 grid", async () => {
    renderApp("/");

    const work = (await screen.findByRole("heading", { name: /selected work/i })).closest("section");
    for (const id of [1, 2, 3, 4]) {
      expect(await within(work).findByRole("link", { name: `Project ${id}` })).toBeInTheDocument();
    }
    expect(within(work).queryByRole("link", { name: "Project 5" })).not.toBeInTheDocument();
    expect(work.querySelector(".project-grid.cols-2")).not.toBeNull();
  });
});
