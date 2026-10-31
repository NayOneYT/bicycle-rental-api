import { applyDecorators } from "@nestjs/common"
import { ApiProperty } from "@nestjs/swagger"
import { IsString, Matches } from "class-validator"

export function IsPrice() {
  return applyDecorators(
    ApiProperty({ example: "12.34" }),
    IsString(),
    Matches(/^([1-9]\d?\.\d{2}|0\.([1-9]\d|0[1-9]))$/, {
      message: "The price must be 0.01-99.99."
    })
  )
}
