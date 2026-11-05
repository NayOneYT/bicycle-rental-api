import { Type } from "class-transformer"
import { IsEnum, IsOptional } from "class-validator"

import { IsId } from "@/shared/decorators/is-id.decorator.js"
import { PaginationDto } from "@/shared/pagination/pagination.dto.js"

import { IsRating } from "../decorators/is-rating.decorator.js"

enum SortField {
  Rating = "rating",
  UpdatedAt = "updatedAt"
}

export class FindBicycleReviewsDto extends PaginationDto {
  @Type(() => Number)
  @IsId()
  bicycleId: number

  @IsOptional()
  @IsRating()
  rating?: number

  @IsOptional()
  @IsEnum(SortField)
  sort?: SortField
}
