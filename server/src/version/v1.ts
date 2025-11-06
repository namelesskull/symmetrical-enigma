import userRoutes from "../modules/user/user.routes";
import chatRoutes from "../modules/chat/chat.routes";
import express from "express";

const app = express();

app.use("/users", userRoutes);
app.use("/chat", chatRoutes);
export default app;
