import { Type } from "class-transformer"
import { IsEnum, IsInt, IsOptional, IsPositive, Max } from "class-validator"

export enum SortOrder {
  ASC = "ASC",
  DESC = "DESC"
}

const DEFAULT_LIMIT = 10
const DEFAULT_PAGE = 1
const DEFAULT_SORT_ORDER = SortOrder.ASC

export class PaginationDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @IsPositive()
  @Max(100)
  limit: number = DEFAULT_LIMIT

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @IsPositive()
  page: number = DEFAULT_PAGE

  @IsOptional()
  @IsEnum(SortOrder)
  order: SortOrder = DEFAULT_SORT_ORDER
}
