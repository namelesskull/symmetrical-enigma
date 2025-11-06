import express, { Request, Response } from "express";
import helloRouter from "./routes/hello";
import { config } from "dotenv";
import morgan from "morgan";
import cookieParser from "cookie-parser";

import v1 from "./version/v1";

config();

const app = express();
const PORT = process.env.PORT || 8000;

app.use(morgan("combined"));
app.use(express.json());
app.use("/hello", helloRouter);
app.use(cookieParser());

app.get("/", (_: Request, res: Response) => {
  res.send("You suck at programming");
});

app.use("/v1", v1);

app.listen(PORT, () => {
  console.log(`:${PORT}`);
});
