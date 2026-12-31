import { ISqliteDatabase } from "src/core/infrastructure/database/SqliteDatabase";
import { FavoriteGithubUser } from "../../domain/entities/FavoriteGithubUser";
import {
  FavoriteGithubRow,
  mapFavoriteRowToDomain,
} from "../mappers/githubMappers";

export class GithubLocalDataSource {
  constructor(private readonly sqliteDatabase: ISqliteDatabase) {}

  public async getFavoriteUsers(): Promise<FavoriteGithubUser[]> {
    const db = await this.sqliteDatabase.getDb();
    const rows = await db.getAllAsync<FavoriteGithubRow>(
      "SELECT id, login, avatar_url, html_url, created_at FROM favorite_github_users ORDER BY created_at DESC"
    );
    return rows.map(mapFavoriteRowToDomain);
  }

  public async getFavoriteByLogin(
    login: string
  ): Promise<FavoriteGithubUser | null> {
    const db = await this.sqliteDatabase.getDb();
    const row = await db.getFirstAsync<FavoriteGithubRow>(
      "SELECT id, login, avatar_url, html_url, created_at FROM favorite_github_users WHERE LOWER(login) = LOWER(?) LIMIT 1",
      [login]
    );
    return row ? mapFavoriteRowToDomain(row) : null;
  }

  public async saveFavoriteUser(user: FavoriteGithubUser): Promise<void> {
    const db = await this.sqliteDatabase.getDb();
    await db.runAsync(
      `INSERT OR REPLACE INTO favorite_github_users (id, login, avatar_url, html_url, created_at)
       VALUES (?, ?, ?, ?, ?)`,
      [user.id, user.login, user.avatarUrl, user.htmlUrl, user.createdAt]
    );
  }

  public async deleteFavoriteUser(id: number): Promise<void> {
    const db = await this.sqliteDatabase.getDb();
    await db.runAsync("DELETE FROM favorite_github_users WHERE id = ?", [id]);
  }
}
