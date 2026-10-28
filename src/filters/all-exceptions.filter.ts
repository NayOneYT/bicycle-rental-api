import { ExceptionFilter, Catch, ArgumentsHost, HttpException, HttpStatus } from "@nestjs/common"
import { HttpAdapterHost } from "@nestjs/core"
import { AppError } from "../app.error.js"

@Catch()
export class AllExceptionFilter implements ExceptionFilter {
  constructor(private readonly httpAdapterHost: HttpAdapterHost) {}

  catch(exception: unknown, host: ArgumentsHost) {
    const { httpAdapter } = this.httpAdapterHost
    const httpContext = host.switchToHttp()
    const statusCode =
      exception instanceof AppError
        ? exception.statusCode
        : exception instanceof HttpException
          ? exception.getStatus()
          : HttpStatus.INTERNAL_SERVER_ERROR
    const response = exception instanceof HttpException ? exception.getResponse() : undefined
    const error =
      exception instanceof AppError
        ? exception.type
        : exception instanceof HttpException
          ? typeof response === "object" && "error" in response
            ? response.error
            : "Unknown Error"
          : "Internal Server Error"
    const message =
      exception instanceof AppError || exception instanceof HttpException ? exception.message : "Internal Server Error"
    const details = exception instanceof AppError ? exception.details : null
    const path = httpAdapter.getRequestUrl(httpContext.getRequest())
    const timestamp = new Date().toISOString()
    httpAdapter.reply(httpContext.getResponse(), { statusCode, error, message, details, path, timestamp }, statusCode)
  }
}
