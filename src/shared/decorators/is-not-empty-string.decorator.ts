import { applyDecorators } from "@nestjs/common"
import { Transform } from "class-transformer"
import { IsNotEmpty, IsString } from "class-validator"

export function IsNotEmptyString() {
  return applyDecorators(
    Transform(({ value }) => (typeof value === "string" ? value.trim() : value)),
    IsString(),
    IsNotEmpty()
  )
}
