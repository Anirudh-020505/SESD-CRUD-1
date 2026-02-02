export class HttpException extends Error {
    public statusCode: number;
    public code: string;
    public details: any;

    constructor(statusCode: number, message: string, code: string = 'ERROR', details: any = null) {
        super(message);
        this.statusCode = statusCode;
        this.code = code;
        this.details = details;
        Object.setPrototypeOf(this, HttpException.prototype);
    }
}

export class NotFoundException extends HttpException {
    constructor(resource: string = 'Resource') {
        super(404, `${resource} not found`, 'NOT_FOUND');
    }
}

export class BadRequestException extends HttpException {
    constructor(message: string, details: any = null) {
        super(400, message, 'BAD_REQUEST', details);
    }
}

export class ValidationException extends HttpException {
    constructor(errors: any[]) {
        super(400, 'Validation failed', 'VALIDATION_ERROR', errors);
    }
}

export class UnauthorizedException extends HttpException {
    constructor(message: string = 'Unauthorized') {
        super(401, message, 'UNAUTHORIZED');
    }
}

export class ConflictException extends HttpException {
    constructor(message: string) {
        super(409, message, 'CONFLICT');
    }
}
