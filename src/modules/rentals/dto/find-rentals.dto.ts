import { IsEnum, IsOptional } from "class-validator"

import { RentalStatus } from "@/database/entities/rental.entity.js"
import { IsDate } from "@/shared/decorators/index.js"
import { PaginationDto } from "@/shared/pagination/pagination.dto.js"

import { SortField } from "../rentals.types.js"

export class FindRentalsDto extends PaginationDto {
  @IsOptional()
  @IsDate()
  startTime?: Date

  @IsOptional()
  @IsEnum(RentalStatus)
  status?: RentalStatus

  @IsOptional()
  @IsEnum(SortField)
  sort?: SortField
}
