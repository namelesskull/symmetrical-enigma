import { Response } from "express";
function errorHandler(error: any, res: Response) {
  const response = {
    success: false,
    message: error.message || "Something went wrong",
    statusCode: 500,
  };
  return res.status(response.statusCode).json(response);
}

export default errorHandler;
