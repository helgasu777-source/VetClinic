import {
    CallHandler,
    ExecutionContext,
    NestInterceptor,
} from '@nestjs/common';
import { Inject, Injectable } from '@nestjs/common';
import type { LoggerService } from '@nestjs/common';
import { WINSTON_MODULE_NEST_PROVIDER } from 'nest-winston';
import { Observable, tap } from 'rxjs';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
    constructor(
        @Inject(WINSTON_MODULE_NEST_PROVIDER)
        private readonly logger: LoggerService,
    ) {}

    intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
        const controllerName = context.getClass().name;
        const methodName = context.getHandler().name;
        const startTime = Date.now();

        // Фиксируем начало вызова метода контроллера
        this.logger.log(`${controllerName}.${methodName} called`, 'LoggingInterceptor');

        return next.handle().pipe(
            tap(() => {
                const duration = Date.now() - startTime;
                // Фиксируем успешное завершение метода контроллера
                this.logger.log(
                    `${controllerName}.${methodName} completed (${duration}ms)`,
                    'LoggingInterceptor',
                );
            }),
        );
    }
}