import { ApiProperty } from "@nestjs/swagger"
import { Type } from "class-transformer"
import { IsOptional } from "class-validator"

import { IsId, IsSortField } from "@/shared/decorators/index.js"
import { PaginationDto } from "@/shared/pagination/pagination.dto.js"

import { IsRating } from "../decorators/index.js"
import { SortField } from "../reviews.types.js"

export class FindBicycleReviewsDto extends PaginationDto {
  @ApiProperty({ description: "ID Велосипеда." })
  @Type(() => Number)
  @IsId()
  bicycleId: number

  @IsOptional()
  @Type(() => Number)
  @IsRating()
  rating?: number

  @IsOptional()
  @IsSortField(SortField, SortField.UpdatedAt)
  sort?: SortField
}
