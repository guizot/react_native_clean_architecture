import { IHttpClient } from "src/core/domain/specifications/IHttpClient";
import { FavoriteGithubUser } from "../domain/entities/FavoriteGithubUser";
import { GithubLocalDataSource } from "../infrastructure/datasources/GithubLocalDataSource";
import { GithubRemoteDataSource } from "../infrastructure/datasources/GithubRemoteDataSource";
import { GithubRepository } from "../infrastructure/implementations/GithubRepository";

describe("GithubRepository", () => {
  const createHttpMock = (): jest.Mocked<IHttpClient> => ({
    get: jest.fn(),
    post: jest.fn(),
    patch: jest.fn(),
    delete: jest.fn(),
  });

  const createLocalMock = (): jest.Mocked<
    Pick<
      GithubLocalDataSource,
      "getFavoriteUsers" | "getFavoriteByLogin" | "saveFavoriteUser" | "deleteFavoriteUser"
    >
  > => ({
    getFavoriteUsers: jest.fn(),
    getFavoriteByLogin: jest.fn(),
    saveFavoriteUser: jest.fn(),
    deleteFavoriteUser: jest.fn(),
  });

  it("searches users using normalized query and maps response", async () => {
    const http = createHttpMock();
    const local = createLocalMock();
    http.get.mockResolvedValue({
      total_count: 1,
      incomplete_results: false,
      items: [
        {
          id: 10,
          login: "torvalds",
          avatar_url: "https://avatar",
          html_url: "https://github.com/torvalds",
        },
      ],
    });

    const repo = new GithubRepository(
      new GithubRemoteDataSource(http),
      local as unknown as GithubLocalDataSource
    );

    const result = await repo.searchUsers({ query: "", page: 1, pageSize: 10 });

    expect(http.get).toHaveBeenCalledWith("/search/users", {
      params: {
        q: "followers:>10000",
        per_page: 10,
        page: 1,
      },
    });
    expect(result.totalCount).toBe(1);
    expect(result.items[0].login).toBe("torvalds");
    expect(result.items[0].htmlUrl).toBe("https://github.com/torvalds");
  });

  it("delegates favorite CRUD operations to local data source", async () => {
    const http = createHttpMock();
    const local = createLocalMock();
    const favorite: FavoriteGithubUser = {
      id: 10,
      login: "torvalds",
      avatarUrl: "https://avatar",
      htmlUrl: "https://github.com/torvalds",
      createdAt: 123456,
    };
    local.getFavoriteUsers.mockResolvedValue([favorite]);
    local.getFavoriteByLogin.mockResolvedValue(favorite);

    const repo = new GithubRepository(
      new GithubRemoteDataSource(http),
      local as unknown as GithubLocalDataSource
    );

    await repo.saveFavoriteUser(favorite);
    expect(local.saveFavoriteUser).toHaveBeenCalledWith(favorite);

    const list = await repo.getFavoriteUsers();
    expect(list).toEqual([favorite]);

    const found = await repo.getFavoriteByLogin("torvalds");
    expect(found).toEqual(favorite);

    await repo.deleteFavoriteUser(10);
    expect(local.deleteFavoriteUser).toHaveBeenCalledWith(10);
  });
});
