import { FavoriteGithubUser } from "../../domain/entities/FavoriteGithubUser";
import { GithubUser } from "../../domain/entities/GithubUser";
import { GithubUserDetail } from "../../domain/entities/GithubUserDetail";

export interface GithubUserRemoteDto {
  id: number;
  login: string;
  avatar_url?: string | null;
  html_url?: string | null;
  url?: string | null;
}

export interface GithubSearchRemoteDto {
  total_count?: number;
  incomplete_results?: boolean;
  items?: GithubUserRemoteDto[];
}

export interface GithubUserDetailRemoteDto extends GithubUserRemoteDto {
  name?: string | null;
  bio?: string | null;
  company?: string | null;
  location?: string | null;
  blog?: string | null;
  email?: string | null;
  twitter_username?: string | null;
  type?: string | null;
  public_repos?: number | null;
  public_gists?: number | null;
  followers?: number | null;
  following?: number | null;
  created_at?: string | null;
  updated_at?: string | null;
}

export interface FavoriteGithubRow {
  id: number;
  login: string;
  avatar_url: string;
  html_url: string;
  created_at: number;
}

export function mapUserDtoToDomain(dto: GithubUserRemoteDto): GithubUser {
  return {
    id: dto.id,
    login: dto.login,
    avatarUrl: dto.avatar_url ?? "",
    htmlUrl: dto.html_url ?? dto.url ?? "",
  };
}

export function mapUserDetailDtoToDomain(
  dto: GithubUserDetailRemoteDto
): GithubUserDetail {
  return {
    id: dto.id,
    login: dto.login,
    name: dto.name?.trim() || null,
    avatarUrl: dto.avatar_url ?? "",
    htmlUrl: dto.html_url ?? dto.url ?? "",
    bio: dto.bio?.trim() || null,
    company: dto.company?.trim() || null,
    location: dto.location?.trim() || null,
    blog: dto.blog?.trim() || null,
    email: dto.email?.trim() || null,
    twitterUsername: dto.twitter_username?.trim() || null,
    type: dto.type ?? "User",
    publicRepos: dto.public_repos ?? 0,
    publicGists: dto.public_gists ?? 0,
    followers: dto.followers ?? 0,
    following: dto.following ?? 0,
    createdAt: dto.created_at ?? null,
    updatedAt: dto.updated_at ?? null,
  };
}

export function mapFavoriteRowToDomain(
  row: FavoriteGithubRow
): FavoriteGithubUser {
  return {
    id: row.id,
    login: row.login,
    avatarUrl: row.avatar_url,
    htmlUrl: row.html_url,
    createdAt: row.created_at,
  };
}

export function mapDetailToFavorite(
  detail: GithubUserDetail,
  createdAt = Date.now()
): FavoriteGithubUser {
  return {
    id: detail.id,
    login: detail.login,
    avatarUrl: detail.avatarUrl,
    htmlUrl: detail.htmlUrl,
    createdAt,
  };
}
