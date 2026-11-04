import { Type } from "class-transformer"
import { IsEnum, IsInt, IsOptional, IsPositive } from "class-validator"

import { RentalStatus } from "@/database/entities/rental.entity.js"
import { IsDate } from "@/shared/decorators/index.js"

enum SortField {
  StartTime = "startTime",
  Status = "status"
}

enum SortOrder {
  ASC = "ASC",
  DESC = "DESC"
}

export class FindRentalsDto {
  @IsOptional()
  @IsDate()
  startTime?: Date

  @IsOptional()
  @IsEnum(RentalStatus)
  status?: RentalStatus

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
