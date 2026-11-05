import { applyDecorators } from "@nestjs/common"
import { ApiProperty } from "@nestjs/swagger"
import { IsEnum } from "class-validator"

export function IsSortField(sortFieldEnum: object, example: unknown) {
  return applyDecorators(
    ApiProperty({
      example,
      description: "Поле, по которому будет выполняться сортировка."
    }),
    IsEnum(sortFieldEnum)
  )
}
