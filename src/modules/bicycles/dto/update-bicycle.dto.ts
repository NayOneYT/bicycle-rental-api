import { IsOptional } from "class-validator"

import { IsNotEmptyString, IsPrice } from "@/shared/decorators/index.js"

export class UpdateBicycleDto {
  @IsOptional()
  @IsNotEmptyString()
  model?: string

  @IsOptional()
  @IsNotEmptyString()
  location?: string

  @IsOptional()
  @IsPrice()
  pricePerHour?: string
}
