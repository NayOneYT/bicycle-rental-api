import { applyDecorators } from "@nestjs/common"
import { IsString, Length } from "class-validator"

export function IsPassword() {
  return applyDecorators(
    IsString(),
    Length(6, 36) // 36 is the safest maximum for bcrypt hashing
  )
}
