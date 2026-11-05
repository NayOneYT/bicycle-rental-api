import { applyDecorators } from "@nestjs/common"
import { ApiProperty } from "@nestjs/swagger"
import { IsString, Matches } from "class-validator"

const PRICE_REGEX = /^([1-9]\d?\.\d{2}|0\.([1-9]\d|0[1-9]))$/

export function IsPricePerHour() {
  return applyDecorators(
    ApiProperty({ example: "12.34", description: "Цена проката велосипеда за час.", pattern: PRICE_REGEX }),
    IsString(),
    Matches(PRICE_REGEX, {
      message: "The price must be 0.01-99.99."
    })
  )
}
