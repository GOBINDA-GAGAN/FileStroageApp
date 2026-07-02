import { ErrorRequestHandler } from "express";
import { HTTPSTATUS } from "../config/http.config";
import { AppError } from "../utils/app-error";
import { ZodError } from "zod";
import { ErrorCodeEnum } from "../enums/error-code.enum";
import { Response } from "express";



const formatZodError = (res: Response, error: ZodError) => {
    const errors = error.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
    }));

    return res.status(HTTPSTATUS.BAD_REQUEST).json({
        message: "Validation failed",
        errors,
        errorCode: ErrorCodeEnum.VALIDATION_ERROR,
    });
};
export const errorHandler: ErrorRequestHandler = (error, req, res, next): any => {
    console.log(`Error occured on PATH:${req.path}`, {
        body: req.body,
        params: req.params,
        error
    })

    if (error instanceof SyntaxError && 'body' in error) {
        return res.status(HTTPSTATUS.BAD_REQUEST).json({
            message: "Invalid json format please check your req.body"
        })
    }


    if (error instanceof ZodError) {
        return formatZodError(res, error)
    }

    if (error instanceof AppError) {
        res.status(error.statusCode).json({
            message: error.message,
            errorCode: error.errorCode
        })
    }

    return res.status(HTTPSTATUS.INTERNAL_SERVER_ERROR).json({
        message: "Internal Server error",
        error: error?.message || "Unknown error"
    })
}