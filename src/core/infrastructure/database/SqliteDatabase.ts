import * as SQLite from "expo-sqlite";

export interface ISqliteDatabase {
  getDb(): Promise<SQLite.SQLiteDatabase>;
}

export class SqliteDatabase implements ISqliteDatabase {
  private dbPromise: Promise<SQLite.SQLiteDatabase> | null = null;

  public async getDb(): Promise<SQLite.SQLiteDatabase> {
    if (!this.dbPromise) {
      this.dbPromise = this.initialize();
    }
    return this.dbPromise;
  }

  private async initialize(): Promise<SQLite.SQLiteDatabase> {
    const db = await SQLite.openDatabaseAsync("app.db");
    await db.execAsync(`
      PRAGMA journal_mode = WAL;
      CREATE TABLE IF NOT EXISTS favorite_github_users (
        id INTEGER PRIMARY KEY NOT NULL,
        login TEXT NOT NULL UNIQUE,
        avatar_url TEXT NOT NULL DEFAULT '',
        html_url TEXT NOT NULL DEFAULT '',
        created_at INTEGER NOT NULL
      );
      CREATE TABLE IF NOT EXISTS app_settings (
        key TEXT PRIMARY KEY NOT NULL,
        value TEXT NOT NULL
      );
    `);
    return db;
  }
}
