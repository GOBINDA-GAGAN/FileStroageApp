import { HttpStatusCodeType, HTTPSTATUS } from "../config/http.config";
import { ErrorCodeEnum, ErrorCodeEnumType } from "../enums/error-code.enum";


export class AppError extends Error {
    public statusCode: HttpStatusCodeType
    public errorCode?: ErrorCodeEnumType

    constructor(
        message: string,
        statusCode: HttpStatusCodeType = HTTPSTATUS.INTERNAL_SERVER_ERROR,
        errorCode?: ErrorCodeEnumType
    ) {
        super(message);
        this.statusCode = statusCode;
        this.errorCode = errorCode
    }

}

export class ConflictException extends Error {
    public readonly statusCode: number;
    public readonly errorCode: string;

    constructor(
        message = "Resource already exists",
        statusCode = 409,
        errorCode = "CONFLICT"
    ) {
        super(message);

        this.name = "ConflictException";
        this.statusCode = statusCode;
        this.errorCode = errorCode;

        Error.captureStackTrace(this, this.constructor);
    }
}




export class InternalServerException extends AppError {
    constructor(
        message = "Internal Server Error",
        errorCode?: ErrorCodeEnumType,
    ) {
        super(
            message,
            HTTPSTATUS.INTERNAL_SERVER_ERROR,
            errorCode || ErrorCodeEnum.INTERNAL_SERVER_ERROR
        )
    }
}