import { Type } from "class-transformer"
import { IsEnum, IsInt, IsOptional, IsPositive } from "class-validator"

import { IsId } from "@/shared/decorators/is-id.decorator.js"

import { IsRating } from "../decorators/is-rating.decorator.js"

enum SortField {
  Rating = "rating",
  UpdatedAt = "updatedAt"
}

enum SortOrder {
  ASC = "ASC",
  DESC = "DESC"
}

export class FindBicycleReviewsDto {
  @Type(() => Number)
  @IsId()
  bicycleId: number

  @IsOptional()
  @IsRating()
  rating?: number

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
