import { IsOptional } from "class-validator"

import { IsLocation, IsModel, IsPricePerHour } from "../decorators/index.js"

export class UpdateBicycleDto {
  @IsOptional()
  @IsModel()
  model?: string

  @IsOptional()
  @IsLocation()
  location?: string

  @IsOptional()
  @IsPricePerHour()
  pricePerHour?: string
}
