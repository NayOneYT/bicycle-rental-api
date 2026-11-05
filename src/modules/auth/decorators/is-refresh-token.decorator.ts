import { applyDecorators } from "@nestjs/common"
import { ApiProperty } from "@nestjs/swagger"
import { Matches } from "class-validator"

import { IsNotEmptyString } from "@/shared/decorators/is-not-empty-string.decorator.js"

const TOKEN_REGEX = /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]\.[A-Za-z0-9-_]$/

export function IsRefreshToken() {
  return applyDecorators(
    ApiProperty({
      example: "Header.Payload.Signature",
      description: "JWT refresh-токен, полученный при входе в систему или обновлении токенов.",
      pattern: TOKEN_REGEX
    }),
    IsNotEmptyString(),
    Matches(TOKEN_REGEX, { message: "Invalid token format." })
  )
}
