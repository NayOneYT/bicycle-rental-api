import { applyDecorators } from "@nestjs/common"
import { ApiProperty } from "@nestjs/swagger"
import { IsInt, Max, Min } from "class-validator"

export function IsRating() {
  return applyDecorators(
    ApiProperty({ example: 5, format: "int32", description: "Оценка проката.", minimum: 1, maximum: 5 }),
    IsInt(),
    Min(1),
    Max(5)
  )
}
