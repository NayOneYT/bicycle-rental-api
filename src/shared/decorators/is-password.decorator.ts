import { applyDecorators } from "@nestjs/common"
import { ApiProperty } from "@nestjs/swagger"
import { IsString, Length } from "class-validator"

const MIN_LENGTH = 6
const MAX_LENGTH = 36 // 36 is the safest maximum for bcrypt hashing

export function IsPassword() {
  return applyDecorators(
    ApiProperty({
      example: "123456",
      format: "password",
      description: "Пароль пользователя.",
      minLength: MIN_LENGTH,
      maxLength: MAX_LENGTH
    }),
    IsString(),
    Length(MIN_LENGTH, MAX_LENGTH)
  )
}
