import { IsEnum, IsOptional } from "class-validator"

import { BicycleStatus } from "@/database/entities/bicycle.entity.js"
import { IsNotEmptyString } from "@/shared/decorators/is-not-empty-string.decorator.js"
import { PaginationDto } from "@/shared/pagination/pagination.dto.js"

enum SortField {
  Status = "status",
  Location = "location",
  PricePerHour = "pricePerHour"
}

export class FindBicyclesDto extends PaginationDto {
  @IsOptional()
  @IsNotEmptyString()
  model?: string

  @IsOptional()
  @IsNotEmptyString()
  location?: string

  @IsOptional()
  @IsEnum(BicycleStatus)
  status?: BicycleStatus

  @IsOptional()
  @IsEnum(SortField)
  sort?: SortField
}
