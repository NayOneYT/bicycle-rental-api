import { applyDecorators } from "@nestjs/common"
import { IsInt, IsPositive } from "class-validator"

export function IsId() {
  return applyDecorators(IsInt(), IsPositive())
}
