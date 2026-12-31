import {
  DEFAULT_GITHUB_SEARCH_QUERY,
  getNextGithubPage,
  GITHUB_SEARCH_MAX_RESULTS,
  normalizeGithubSearchQuery,
} from "../domain/policies/githubSearchPolicy";

describe("githubSearchPolicy", () => {
  it("falls back to default query when input is blank", () => {
    expect(normalizeGithubSearchQuery("")).toBe(DEFAULT_GITHUB_SEARCH_QUERY);
    expect(normalizeGithubSearchQuery("   ")).toBe(DEFAULT_GITHUB_SEARCH_QUERY);
  });

  it("trims non-empty search queries", () => {
    expect(normalizeGithubSearchQuery("  torvalds  ")).toBe("torvalds");
  });

  it("returns next page when full page returned and below total/cap", () => {
    expect(
      getNextGithubPage({
        currentPage: 1,
        pageSize: 10,
        loadedCount: 10,
        totalCount: 50,
        lastPageItemCount: 10,
      })
    ).toBe(2);
  });

  it("returns undefined when last page has fewer items than pageSize", () => {
    expect(
      getNextGithubPage({
        currentPage: 2,
        pageSize: 10,
        loadedCount: 14,
        totalCount: 50,
        lastPageItemCount: 4,
      })
    ).toBeUndefined();
  });

  it("stops at GitHub search API 1000-item cap", () => {
    expect(
      getNextGithubPage({
        currentPage: 100,
        pageSize: 10,
        loadedCount: GITHUB_SEARCH_MAX_RESULTS,
        totalCount: 50000,
        lastPageItemCount: 10,
      })
    ).toBeUndefined();
  });
});
