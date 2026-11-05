import { applyDecorators } from "@nestjs/common"
import { ApiProperty } from "@nestjs/swagger"

import { IsNotEmptyString } from "@/shared/decorators/index.js"

export function IsLocation() {
  return applyDecorators(
    ApiProperty({ example: "г. Витебск, ул. Ленина, 54", description: "Адрес проката." }),
    IsNotEmptyString()
  )
}
