import { IHttpClient } from "src/core/domain/specifications/IHttpClient";
import { GithubSearchParams } from "../../domain/repositories/IGithubRepository";
import { normalizeGithubSearchQuery } from "../../domain/policies/githubSearchPolicy";
import {
  GithubSearchRemoteDto,
  GithubUserDetailRemoteDto,
} from "../mappers/githubMappers";

export class GithubRemoteDataSource {
  constructor(private readonly httpClient: IHttpClient) {}

  public async searchUsers(
    params: GithubSearchParams
  ): Promise<GithubSearchRemoteDto> {
    return this.httpClient.get<GithubSearchRemoteDto>("/search/users", {
      params: {
        q: normalizeGithubSearchQuery(params.query),
        per_page: params.pageSize,
        page: params.page,
      },
    });
  }

  public async getUserDetail(
    username: string
  ): Promise<GithubUserDetailRemoteDto> {
    return this.httpClient.get<GithubUserDetailRemoteDto>(
      `/users/${encodeURIComponent(username)}`
    );
  }
}
