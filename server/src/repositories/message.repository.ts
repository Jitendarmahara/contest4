import type { MessageRecord } from "../types/message.types";
import { eq } from "drizzle-orm";
import {Messages} from "../db/schema"
import {db} from "../db"
export class MessageRepository {
  async create(
    _sessionId: string,
    _type: "input" | "output",
    _content: string,
  ): Promise<MessageRecord> {
    throw new Error("TODO");
  }

  async findBySessionId(_sessionId: string): Promise<MessageRecord[]> {
    const rows = db
      .select()
      .from(Messages)
      .where(eq(Messages.sessionId, Number(_sessionId)))
      .all();
    return  rows.map((x)=>({
      id : x.id.toString(),
      sessionId : x.sessionId.toString(),
      role : x.role,
      content : x.content,
      createdAt : new Date(x.createdAt),
      type : "input"
    }))
  }

  async deleteBySessionId(_sessionId: string): Promise<void> {
    db.delete(Messages).where(eq(Messages.sessionId, Number(_sessionId))).run();
  }
}

export const messageRepository = new MessageRepository();
