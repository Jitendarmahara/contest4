import { randomUUID } from "crypto";
import type { Session } from "../types/session.types";
import { db } from "../db";
import { Sessions } from "@/db/schema";
import { eq } from "drizzle-orm";
let projectid = 44;
export class SessionRepository {
  async create(): Promise<Session> {
    const id = Math.random();
    const createdat = Date.now();
    const rows = db.insert(Sessions).values({ projectId: projectid, status: "ACTIVE" }).returning().all();

    return {
      id: randomUUID(),
      createdAt: new Date(),
      closedAt: new Date(),
    };
  }

  async findById(_sessionId: string): Promise<Session | null> {
    const rows = db.select().from(Sessions).where(eq(Sessions.id, Number(_sessionId))).all();
    return {
      id: rows[0]!.id.toString(),
      createdAt : new Date,
      closedAt : new Date

    }
  }

  async close(_sessionId: string): Promise<void> {
        db.update(Sessions)
      .set({ status: "CLOSED" })
      .where(eq(Sessions.id, Number(_sessionId)))
      .run();
  }

  async listActive(): Promise<Session[]> {
        const rows = db
      .select()
      .from(Sessions)
      .where(eq(Sessions.status, "ACTIVE"))
      .all();

    return  rows.map((x)=> ({
      id : x.id.toString(),
      createdAt :  new Date(x.createdAt),
      closedAt : new Date,
    }))
  }
}
export const sessionRepository = new SessionRepository();