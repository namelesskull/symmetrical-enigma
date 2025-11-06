import express from "express";
import { getConversations } from "./chat.controller";
import { authMiddleware } from "../../middlewares/auth";

const router = express.Router();

router.get("/conversations", authMiddleware, getConversations);

export default router;
