import { Response } from "express";

interface SuccessResponse<T = any> {
  success: true;
  message: string;
  data?: T;
}

interface ErrorResponse {
  success: false;
  message: string;
  statusCode: number;
  error?: any;
}

export const sendSuccess = <T>(
  res: Response,
  data: T,
  message: string = "Success",
  statusCode: number = 200,
) => {
  const response: SuccessResponse<T> = {
    success: true,
    message,
    data,
  };
  return res.status(statusCode).json(response);
};

export const sendError = (
  res: Response,
  error: any,
  message: string = "Something went wrong",
  statusCode: number = 500,
) => {
  const response: ErrorResponse = {
    success: false,
    message: error?.message || message,
    statusCode,
    error: error?.details || error,
  };
  return res.status(statusCode).json(response);
};
