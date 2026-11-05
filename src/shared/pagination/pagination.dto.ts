import { ApiPropertyOptional } from "@nestjs/swagger"
import { Type } from "class-transformer"
import { IsEnum, IsInt, IsOptional, IsPositive, Max } from "class-validator"

export enum SortOrder {
  ASC = "ASC",
  DESC = "DESC"
}

const DEFAULT_LIMIT = 10
const MAX_LIMIT = 100
const DEFAULT_PAGE = 1
const DEFAULT_SORT_ORDER = SortOrder.ASC

export class PaginationDto {
  @ApiPropertyOptional({
    example: DEFAULT_LIMIT,
    format: "int32",
    description: "Максимальное количество запрашиваемых записей.",
    minimum: 1,
    maximum: MAX_LIMIT
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @IsPositive()
  @Max(MAX_LIMIT)
  limit: number = DEFAULT_LIMIT

  @ApiPropertyOptional({
    example: DEFAULT_PAGE,
    format: "int32",
    description: "Номер страницы результатов.",
    minimum: 1
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @IsPositive()
  page: number = DEFAULT_PAGE

  @ApiPropertyOptional({ example: DEFAULT_SORT_ORDER, description: "Направление сортировки." })
  @IsOptional()
  @IsEnum(SortOrder)
  order: SortOrder = DEFAULT_SORT_ORDER
}
