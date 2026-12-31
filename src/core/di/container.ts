import { Env } from "src/core/domain/entities/Env";
import { IHttpClient } from "src/core/domain/specifications/IHttpClient";
import {
  ISqliteDatabase,
  SqliteDatabase,
} from "src/core/infrastructure/database/SqliteDatabase";
import {
  ISettingsLocalDataSource,
  SettingsLocalDataSource,
} from "src/core/infrastructure/datasources/SettingsLocalDataSource";
import { HttpClient } from "src/core/infrastructure/implementations/HttpClient";
import { I18n } from "src/core/presentation/i18n";
import { IGithubRepository } from "src/github/domain/repositories/IGithubRepository";
import { GithubLocalDataSource } from "src/github/infrastructure/datasources/GithubLocalDataSource";
import { GithubRemoteDataSource } from "src/github/infrastructure/datasources/GithubRemoteDataSource";
import { GithubRepository } from "src/github/infrastructure/implementations/GithubRepository";

export interface AppContainer {
  env: Env;
  i18n: I18n;
  httpClient: IHttpClient;
  sqliteDatabase: ISqliteDatabase;
  settingsLocalDataSource: ISettingsLocalDataSource;
  githubRepository: IGithubRepository;
}

export function createAppContainer(
  overrides?: Partial<AppContainer>
): AppContainer {
  const env: Env = overrides?.env ?? {
    apiUrl: process.env.EXPO_PUBLIC_API_URL || "https://api.github.com",
    githubToken: process.env.EXPO_PUBLIC_GITHUB_TOKEN || "",
  };
  const i18n = overrides?.i18n ?? new I18n();
  const httpClient = overrides?.httpClient ?? new HttpClient(env);
  const sqliteDatabase = overrides?.sqliteDatabase ?? new SqliteDatabase();
  const settingsLocalDataSource =
    overrides?.settingsLocalDataSource ??
    new SettingsLocalDataSource(sqliteDatabase);
  const githubRepository =
    overrides?.githubRepository ??
    new GithubRepository(
      new GithubRemoteDataSource(httpClient),
      new GithubLocalDataSource(sqliteDatabase)
    );

  return {
    env,
    i18n,
    httpClient,
    sqliteDatabase,
    settingsLocalDataSource,
    githubRepository,
  };
}
