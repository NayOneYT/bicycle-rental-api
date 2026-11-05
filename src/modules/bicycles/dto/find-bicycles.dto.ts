import { ApiPropertyOptional } from "@nestjs/swagger"
import { IsEnum, IsOptional } from "class-validator"

import { BicycleStatus } from "@/database/entities/bicycle.entity.js"
import { IsSortField } from "@/shared/decorators/index.js"
import { PaginationDto } from "@/shared/pagination/pagination.dto.js"

import { SortField } from "../bicycles.types.js"
import { IsLocation, IsModel } from "../decorators/index.js"

export class FindBicyclesDto extends PaginationDto {
  @IsOptional()
  @IsModel()
  model?: string

  @IsOptional()
  @IsLocation()
  location?: string

  @ApiPropertyOptional({ example: BicycleStatus.Available, description: "Статус доступности велосипеда." })
  @IsOptional()
  @IsEnum(BicycleStatus)
  status?: BicycleStatus

  @IsOptional()
  @IsSortField(SortField, SortField.PricePerHour)
  sort?: SortField
}
