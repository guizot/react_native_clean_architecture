import { FavoriteGithubUser } from "../entities/FavoriteGithubUser";
import { GithubUser } from "../entities/GithubUser";
import { GithubUserDetail } from "../entities/GithubUserDetail";

export interface GithubSearchParams {
  query: string;
  page: number;
  pageSize: number;
}

export interface GithubSearchResult {
  items: GithubUser[];
  totalCount: number;
  incompleteResults: boolean;
}

export interface IGithubRepository {
  searchUsers(params: GithubSearchParams): Promise<GithubSearchResult>;
  getUserDetail(username: string): Promise<GithubUserDetail>;
  getFavoriteUsers(): Promise<FavoriteGithubUser[]>;
  getFavoriteByLogin(login: string): Promise<FavoriteGithubUser | null>;
  saveFavoriteUser(user: FavoriteGithubUser): Promise<void>;
  deleteFavoriteUser(id: number): Promise<void>;
}
