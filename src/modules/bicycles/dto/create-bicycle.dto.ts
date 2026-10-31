import { IsNotEmptyString, IsPrice } from "@/shared/decorators/index.js"

export class CreateBicycleDto {
  @IsNotEmptyString()
  model: string

  @IsNotEmptyString()
  location: string

  @IsPrice()
  pricePerHour: string
}
