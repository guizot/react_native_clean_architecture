export const DEFAULT_GITHUB_SEARCH_QUERY = "followers:>10000";
export const DEFAULT_GITHUB_PAGE_SIZE = 10;
export const GITHUB_SEARCH_MAX_RESULTS = 1000;

export function normalizeGithubSearchQuery(rawQuery: string): string {
  const trimmed = rawQuery.trim();
  return trimmed.length > 0 ? trimmed : DEFAULT_GITHUB_SEARCH_QUERY;
}

export function getNextGithubPage(params: {
  currentPage: number;
  pageSize: number;
  loadedCount: number;
  totalCount: number;
  lastPageItemCount: number;
}): number | undefined {
  const { currentPage, pageSize, loadedCount, totalCount, lastPageItemCount } = params;
  if (lastPageItemCount < pageSize) {
    return undefined;
  }
  const effectiveTotal = Math.min(totalCount, GITHUB_SEARCH_MAX_RESULTS);
  if (loadedCount >= effectiveTotal) {
    return undefined;
  }
  return currentPage + 1;
}
