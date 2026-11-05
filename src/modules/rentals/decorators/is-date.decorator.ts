import { applyDecorators } from "@nestjs/common"
import { ApiProperty } from "@nestjs/swagger"
import { Type } from "class-transformer"
import { IsDate as ClassValidatorIsDate } from "class-validator"

export function IsDate() {
  return applyDecorators(
    ApiProperty({ example: "2026-11-02T12:00:00.000Z" }),
    Type(() => Date),
    ClassValidatorIsDate()
  )
}
