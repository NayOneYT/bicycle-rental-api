import { applyDecorators } from "@nestjs/common"
import { IsInt, Max, Min } from "class-validator"

export function IsRating() {
  return applyDecorators(IsInt(), Min(1), Max(5))
}
