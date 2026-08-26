import { drizzle } from 'drizzle-orm/expo-sqlite';
import { openDatabaseSync } from 'expo-sqlite';
import * as schema from './schema';

// 로컬(온디바이스) DB. 나중에 서버 Postgres 추가 시 스키마는 그대로 이식.
const expoDb = openDatabaseSync('planner.db', { enableChangeListener: true });

export const db = drizzle(expoDb, { schema });

// v1: 마이그레이션 파이프라인 대신 런타임 테이블 생성.
// 스키마가 안정화되면 drizzle-kit 마이그레이션으로 전환.
export function initDb() {
  expoDb.execSync(`
    CREATE TABLE IF NOT EXISTS goals (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      domain TEXT NOT NULL,
      type TEXT NOT NULL DEFAULT 'project',
      horizon TEXT NOT NULL DEFAULT 'month',
      start_date TEXT,
      due_date TEXT,
      size TEXT,
      fixed INTEGER NOT NULL DEFAULT 0,
      priority INTEGER NOT NULL DEFAULT 2,
      parent_id INTEGER,
      status TEXT NOT NULL DEFAULT 'active',
      created_at TEXT NOT NULL DEFAULT (current_timestamp)
    );
  `);
}

initDb();
