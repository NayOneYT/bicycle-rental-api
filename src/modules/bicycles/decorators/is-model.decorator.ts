import { applyDecorators } from "@nestjs/common"
import { ApiProperty } from "@nestjs/swagger"

import { IsNotEmptyString } from "@/shared/decorators/index.js"

export function IsModel() {
  return applyDecorators(
    ApiProperty({ example: "Stark Router 27.4 HD", description: "Модель велосипеда." }),
    IsNotEmptyString()
  )
}
