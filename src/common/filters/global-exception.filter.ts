import {
    ArgumentsHost,
    Catch,
    ExceptionFilter,
    HttpException,
    HttpStatus,
} from '@nestjs/common';
import { Inject, Injectable } from '@nestjs/common';
import type { LoggerService } from '@nestjs/common';
import { Request, Response } from 'express';
import { WINSTON_MODULE_NEST_PROVIDER } from 'nest-winston';

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
    constructor(
        @Inject(WINSTON_MODULE_NEST_PROVIDER)
        private readonly logger: LoggerService,
    ) {}

    catch(exception: unknown, host: ArgumentsHost): void {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse<Response>();
        const request = ctx.getRequest<Request>();

        let status = HttpStatus.INTERNAL_SERVER_ERROR;
        let message: string | string[] = 'Internal server error';
        let errorName = 'Internal Server Error';

        if (exception instanceof HttpException) {
            status = exception.getStatus();
            const exceptionResponse = exception.getResponse();

            if (typeof exceptionResponse === 'string') {
                message = exceptionResponse;
            } else if (typeof exceptionResponse === 'object' && exceptionResponse !== null) {
                const respObj = exceptionResponse as Record<string, unknown>;
                message = (respObj.message as string | string[]) || exception.message;
                errorName = (respObj.error as string) || exception.name;
            }
        } else if (exception instanceof Error) {
            message = exception.message;
        }

        const logMessage = `${request.method} ${request.url} -> ${status}: ${
            Array.isArray(message) ? message.join(', ') : message
        }`;

        // Бизнес-ошибки (4xx) пишем с уровнем warn/error, критические сбои (5xx) — как error со стеком
        if (status >= 500) {
            this.logger.error(
                logMessage,
                exception instanceof Error ? exception.stack : undefined,
                'GlobalExceptionFilter',
            );
        } else {
            this.logger.error(logMessage, undefined, 'GlobalExceptionFilter');
        }

        // Возвращаем клиенту стандартный ответ, сохраняя работу всех исключений из ДЗ №13
        response.status(status).json({
            statusCode: status,
            message,
            error: errorName,
            timestamp: new Date().toISOString(),
            path: request.url,
        });
    }
}