import { Router } from "express";
import { messageRepository } from "@/repositories/message.repository";
import { sessionService } from "@/services/session.service";
export const sessionRouter = Router();

sessionRouter.get("/:sessionId/messages", async (req, res) => {
  try{
    const messages = await messageRepository.findBySessionId(req.params.sessionId);
    return res.json({messages})
  }catch(e){
  res.status(501).json({
    error: "Not Implemented",
    message:
      "Implement GET /api/sessions/:sessionId/messages to restore session history.",
  });
}
});

sessionRouter.post("/:sessionId/close", async(req, res) => {
  try{
    await sessionService.closeSession(req.params.sessionId);
    return res.send("closed")
  }
  catch(e){
  res.status(501).json({
    error: "Not Implemented",
    message: "Implement POST /api/sessions/:sessionId/close to end a session.",
  });
}
});
