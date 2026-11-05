import { ApiForbiddenResponse } from "@nestjs/swagger"

export function ApiForbiddenError() {
  return ApiForbiddenResponse({
    description: "Недостаточно прав.",
    example: {
      statusCode: 403,
      error: "Forbidden",
      message: "Forbidden resource",
      details: null,
      path: "/api/users/2",
      timestamp: "2026-11-05T18:41:44.673Z"
    }
  })
}
