export class AppError extends Error {
  public readonly statusCode: number

  constructor(
    public readonly type: AppErrorType,
    message: string,
    public readonly details: Record<string, unknown> | null = null
  ) {
    super(message)
    this.statusCode = AppErrorStatusMap[type]
  }
}

export enum AppErrorType {
  BadRequest = "Bad Request",
  Unauthorized = "Unauthorized",
  Forbidden = "Forbidden",
  NotFound = "Not Found",
  Conflict = "Conflict",
  InternalServerError = "Internal Server Error"
}

const AppErrorStatusMap: Record<AppErrorType, number> = {
  [AppErrorType.BadRequest]: 400,
  [AppErrorType.Unauthorized]: 401,
  [AppErrorType.Forbidden]: 403,
  [AppErrorType.NotFound]: 404,
  [AppErrorType.Conflict]: 409,
  [AppErrorType.InternalServerError]: 500
}
