import { ApiBadRequestResponse } from "@nestjs/swagger"

export function ApiValidationError() {
  return ApiBadRequestResponse({
    description: "Ошибка валидации входных данных.",
    example: {
      statusCode: 400,
      error: "Bad Request",
      message: "Validation failed",
      details: {
        username: "username must be longer than or equal to 3 characters",
        email: "email must be an email"
      },
      path: "/api/auth/register",
      timestamp: "2026-11-05T18:20:09.907Z"
    }
  })
}
