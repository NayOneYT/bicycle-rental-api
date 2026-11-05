import { applyDecorators } from "@nestjs/common"
import { ApiProperty } from "@nestjs/swagger"
import { IsInt, IsPositive } from "class-validator"

export function IsId() {
  return applyDecorators(ApiProperty({ example: 1, format: "int32", minimum: 1 }), IsInt(), IsPositive())
}
