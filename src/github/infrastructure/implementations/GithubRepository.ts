import { FavoriteGithubUser } from "../../domain/entities/FavoriteGithubUser";
import { GithubUserDetail } from "../../domain/entities/GithubUserDetail";
import {
  GithubSearchParams,
  GithubSearchResult,
  IGithubRepository,
} from "../../domain/repositories/IGithubRepository";
import { GithubLocalDataSource } from "../datasources/GithubLocalDataSource";
import { GithubRemoteDataSource } from "../datasources/GithubRemoteDataSource";
import {
  mapUserDetailDtoToDomain,
  mapUserDtoToDomain,
} from "../mappers/githubMappers";

export class GithubRepository implements IGithubRepository {
  constructor(
    private readonly remoteDataSource: GithubRemoteDataSource,
    private readonly localDataSource: GithubLocalDataSource
  ) {}

  public async searchUsers(
    params: GithubSearchParams
  ): Promise<GithubSearchResult> {
    const dto = await this.remoteDataSource.searchUsers(params);
    return {
      items: (dto.items ?? []).map(mapUserDtoToDomain),
      totalCount: dto.total_count ?? 0,
      incompleteResults: dto.incomplete_results ?? false,
    };
  }

  public async getUserDetail(username: string): Promise<GithubUserDetail> {
    const dto = await this.remoteDataSource.getUserDetail(username);
    return mapUserDetailDtoToDomain(dto);
  }

  public async getFavoriteUsers(): Promise<FavoriteGithubUser[]> {
    return this.localDataSource.getFavoriteUsers();
  }

  public async getFavoriteByLogin(
    login: string
  ): Promise<FavoriteGithubUser | null> {
    return this.localDataSource.getFavoriteByLogin(login);
  }

  public async saveFavoriteUser(user: FavoriteGithubUser): Promise<void> {
    return this.localDataSource.saveFavoriteUser(user);
  }

  public async deleteFavoriteUser(id: number): Promise<void> {
    return this.localDataSource.deleteFavoriteUser(id);
  }
}

export default GithubRepository;
