import { IsLocation, IsModel, IsPricePerHour } from "../decorators/index.js"

export class CreateBicycleDto {
  @IsModel()
  model: string

  @IsLocation()
  location: string

  @IsPricePerHour()
  pricePerHour: string
}
