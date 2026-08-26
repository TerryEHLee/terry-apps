import { desc, eq } from 'drizzle-orm';
import { db } from '@/db/client';
import { goals, type NewGoal } from '@/db/schema';

// useLiveQuery에 넘길 쿼리 빌더 (활성/완료 모두, 최신순)
export function goalsQuery() {
  return db.select().from(goals).orderBy(desc(goals.createdAt));
}

export function addGoal(input: NewGoal) {
  return db.insert(goals).values(input).run();
}

export function toggleGoalDone(id: number, done: boolean) {
  return db
    .update(goals)
    .set({ status: done ? 'done' : 'active' })
    .where(eq(goals.id, id))
    .run();
}

export function removeGoal(id: number) {
  return db.delete(goals).where(eq(goals.id, id)).run();
}
