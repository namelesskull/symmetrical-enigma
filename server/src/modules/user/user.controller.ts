import { Response } from "express";
import errorHandler from "../../libs/error";
import prisma from "../../libs/prisma-client";
import bcrypt from "bcrypt";
import { sendError, sendSuccess } from "../../libs/response";
import jwt from "jsonwebtoken";

const signUp = async (req: any, res: Response) => {
  try {
    const { email, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);
    await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
      },
    });

    return sendSuccess(res, { email });
  } catch (error) {
    return errorHandler(error, res);
  }
};

const signIn = async (req: any, res: Response) => {
  try {
    const { email, password } = req.body;

    const user = await prisma.user.findUnique({
      where: { email },
      select: { id: true, password: true },
    });

    if (!user) {
      return sendError(res, {}, "User Not Found", 404);
    }

    const isValid = await bcrypt.compare(password, user.password);

    if (!isValid) {
      return sendError(res, {}, "Password Wrong!", 401);
    }

    const payload = { email, id: user.id };
    const token = jwt.sign(payload, process.env.JWT_SECRET as string, {
      expiresIn: "7d",
    });

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.status(200);
  } catch (error) {
    errorHandler(error, res);
  }
};
export { signUp, signIn };
