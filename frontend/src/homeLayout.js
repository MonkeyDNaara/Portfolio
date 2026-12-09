// How many featured projects the home page shows, and in which grid.

export const MAX_FEATURED = 6;

/**
 * Projects for the home page: the featured ones (in project order, at most
 * MAX_FEATURED), or the first three if none is featured yet.
 */
export function homeProjects(projects) {
  const featured = projects.filter((p) => p.featured);
  return featured.length ? featured.slice(0, MAX_FEATURED) : projects.slice(0, 3);
}

/**
 * Grid class for `count` cards: 3 → bento (one big card + two stacked),
 * 1 → one card, 2 and 4 → two columns, 5–6 → the normal 3-column grid.
 */
export function homeLayout(count) {
  if (count === 3) return "bento";
  if (count === 1) return "project-grid cols-1";
  if (count === 2 || count === 4) return "project-grid cols-2";
  return "project-grid";
}
