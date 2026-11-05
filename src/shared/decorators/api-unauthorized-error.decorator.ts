import { ApiUnauthorizedResponse } from "@nestjs/swagger"

export function ApiUnauthorizedError() {
  return ApiUnauthorizedResponse({
    description: "Ошибка аутентификации.",
    example: {
      statusCode: 401,
      error: "Unauthorized",
      message: "Unauthorized",
      details: null,
      path: "/api/rentals",
      timestamp: "2026-11-05T18:36:28.291Z"
    }
  })
}
