import { applyDecorators } from "@nestjs/common"
import { ApiProperty } from "@nestjs/swagger"
import { IsEmail as ClassValidatorIsEmail } from "class-validator"

import { ToLowerCase } from "./to-lower-case.decorator.js"

export function IsEmail() {
  return applyDecorators(
    ApiProperty({ example: "email@example.com", format: "email", description: "Уникальный email пользователя." }),
    ToLowerCase(),
    ClassValidatorIsEmail()
  )
}
