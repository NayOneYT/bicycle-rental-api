import { applyDecorators } from "@nestjs/common"
import { ApiProperty } from "@nestjs/swagger"
import { IsString, Length } from "class-validator"

import { ToLowerCase } from "./to-lower-case.decorator.js"

const MIN_LENGTH = 3
const MAX_LENGTH = 30

export function IsUsername() {
  return applyDecorators(
    ApiProperty({
      example: "username",
      description: "Уникальный username пользователя.",
      minLength: MIN_LENGTH,
      maxLength: MAX_LENGTH
    }),
    ToLowerCase(),
    IsString(),
    Length(MIN_LENGTH, MAX_LENGTH)
  )
}
