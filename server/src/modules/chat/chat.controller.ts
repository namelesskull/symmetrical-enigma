import { Response } from "express";
import errorHandler from "../../libs/error";
import prisma from "../../libs/prisma-client";
import { sendError, sendSuccess } from "../../libs/response";

const getConversations = async (req: any, res: Response) => {
  try {
    const userId = req.user.id;
    const conversations = await prisma.conversations.findMany({
      where: {
        userId,
      },
      select: {
        id: true,
        title: true,
      },
    });

    return sendSuccess(res, conversations);
  } catch (error) {
    return errorHandler(error, res);
  }
};

const getConversationDetail = async (req: any, res: Response) => {
  try {
    const userId = req.user.id;
    const { conversationId } = req.params;

    if (!conversationId) {
      return sendError(
        res,
        { error: "conversationId required!" },
        "conversationId required!",
        401,
      );
    }

    const conversation = await prisma.conversations.findFirst({
      where: {
        id: conversationId,
        userId,
      },
      include: {
        messages: true,
      },
    });

    return sendSuccess(res, conversation);
  } catch (error) {
    return errorHandler(error, res);
  }
};

export { getConversations, getConversationDetail };
