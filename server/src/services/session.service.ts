import { sessionRepository } from "@/repositories/session.repository";
import type { CreateSessionResult } from "../types/session.types";
import { terminalService } from "./terminal.service";

export class SessionService {
  async createSession(): Promise<CreateSessionResult> {
    const session = await sessionRepository.create();

    await terminalService.startTerminal(session.id);
    return {
      sessionId : session.id,
      url : `session/${session.id}`
    }
  }

  async getSession(_sessionId: string): Promise<void> {

  }

  async closeSession(_sessionId: string): Promise<void> {
    await terminalService.stopTerminal(_sessionId);
    await sessionRepository.close(_sessionId);

  }
}

export const sessionService = new SessionService();
