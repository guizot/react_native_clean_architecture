import { ISqliteDatabase } from "../database/SqliteDatabase";

export interface ISettingsLocalDataSource {
  getValue(key: string): Promise<string | null>;
  setValue(key: string, value: string): Promise<void>;
}

interface SettingRow {
  value: string;
}

export class SettingsLocalDataSource implements ISettingsLocalDataSource {
  constructor(private readonly database: ISqliteDatabase) {}

  public async getValue(key: string): Promise<string | null> {
    const db = await this.database.getDb();
    const row = await db.getFirstAsync<SettingRow>(
      "SELECT value FROM app_settings WHERE key = ? LIMIT 1",
      [key]
    );
    return row ? row.value : null;
  }

  public async setValue(key: string, value: string): Promise<void> {
    const db = await this.database.getDb();
    await db.runAsync(
      "INSERT OR REPLACE INTO app_settings (key, value) VALUES (?, ?)",
      [key, value]
    );
  }
}
