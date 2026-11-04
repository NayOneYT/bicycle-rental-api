import { Type } from "class-transformer"
import { IsEnum, IsInt, IsNotEmpty, IsOptional, IsPositive, IsString } from "class-validator"

import { BicycleStatus } from "@/database/entities/bicycle.entity.js"
import { IsNotEmptyString } from "@/shared/decorators/is-not-empty-string.decorator.js"

enum SortField {
  Status = "status",
  Location = "location",
  PricePerHour = "pricePerHour"
}

enum SortOrder {
  ASC = "ASC",
  DESC = "DESC"
}

export class FindBicyclesDto {
  @IsOptional()
  @IsNotEmptyString()
  model?: string

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  location?: string

  @IsOptional()
  @IsEnum(BicycleStatus)
  status?: BicycleStatus

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @IsPositive()
  limit: number = 10

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @IsPositive()
  page: number = 1

  @IsOptional()
  @IsEnum(SortField)
  sort?: SortField

  @IsOptional()
  @IsEnum(SortOrder)
  order: SortOrder = SortOrder.ASC
}
