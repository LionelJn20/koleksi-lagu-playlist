import sqlite3 from "sqlite3";
import { open } from "sqlite";

let db: any;

export async function getDB() {
  if (!db) {
    db = await open({
      filename: "./playlist.db",
      driver: sqlite3.Database,
    });

    await db.exec(`
      CREATE TABLE IF NOT EXISTS playlist (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        artist TEXT NOT NULL
      );
    `);
  }
  return db;
}
