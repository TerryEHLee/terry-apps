import { sql } from 'drizzle-orm';
import { integer, sqliteTable, text } from 'drizzle-orm/sqlite-core';

// 목표 — 마감형 프로젝트 + 반복형 습관을 하나로 통합
export const goals = sqliteTable('goals', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  title: text('title').notNull(),
  domain: text('domain').notNull(), // 바프 · 코테 · 창업 · 묵상 ...
  type: text('type', { enum: ['project', 'habit'] }).notNull().default('project'), // 마감형 / 반복형
  horizon: text('horizon', { enum: ['year', 'quarter', 'month', 'week', 'day'] })
    .notNull()
    .default('month'), // 시간 지평
  startDate: text('start_date'), // ISO
  dueDate: text('due_date'), // ISO
  size: text('size', { enum: ['S', 'M', 'L'] }), // 선택적 크기 (용량 로직용)
  fixed: integer('fixed', { mode: 'boolean' }).notNull().default(false), // 고정 vs 유연
  priority: integer('priority').notNull().default(2), // 1(높음) ~ 3(낮음)
  parentId: integer('parent_id'), // 위계 (부모 목표)
  status: text('status', { enum: ['active', 'done', 'archived'] }).notNull().default('active'),
  createdAt: text('created_at')
    .notNull()
    .default(sql`(current_timestamp)`),
});

export type Goal = typeof goals.$inferSelect;
export type NewGoal = typeof goals.$inferInsert;
