import {
  mapDetailToFavorite,
  mapFavoriteRowToDomain,
  mapUserDetailDtoToDomain,
  mapUserDtoToDomain,
} from "../infrastructure/mappers/githubMappers";

describe("githubMappers", () => {
  it("maps remote user dto preferring html_url over api url", () => {
    const user = mapUserDtoToDomain({
      id: 1,
      login: "torvalds",
      avatar_url: "https://avatars.githubusercontent.com/u/1024025",
      html_url: "https://github.com/torvalds",
      url: "https://api.github.com/users/torvalds",
    });

    expect(user).toEqual({
      id: 1,
      login: "torvalds",
      avatarUrl: "https://avatars.githubusercontent.com/u/1024025",
      htmlUrl: "https://github.com/torvalds",
    });
  });

  it("normalizes blank detail fields to null and defaults counters to 0", () => {
    const detail = mapUserDetailDtoToDomain({
      id: 42,
      login: "octocat",
      name: "   ",
      bio: "",
      company: "GitHub",
      followers: 100,
    });

    expect(detail.name).toBeNull();
    expect(detail.bio).toBeNull();
    expect(detail.company).toBe("GitHub");
    expect(detail.followers).toBe(100);
    expect(detail.following).toBe(0);
    expect(detail.publicRepos).toBe(0);
  });

  it("maps favorite sqlite row and detail to FavoriteGithubUser", () => {
    const row = mapFavoriteRowToDomain({
      id: 7,
      login: "guizot",
      avatar_url: "https://img/7",
      html_url: "https://github.com/guizot",
      created_at: 1700000000,
    });

    expect(row).toEqual({
      id: 7,
      login: "guizot",
      avatarUrl: "https://img/7",
      htmlUrl: "https://github.com/guizot",
      createdAt: 1700000000,
    });

    const fromDetail = mapDetailToFavorite(
      mapUserDetailDtoToDomain({
        id: 7,
        login: "guizot",
        avatar_url: "https://img/7",
        html_url: "https://github.com/guizot",
      }),
      1700000000
    );

    expect(fromDetail).toEqual(row);
  });
});
