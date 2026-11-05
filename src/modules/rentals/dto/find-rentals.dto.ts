import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger"
import { IsEnum, IsOptional } from "class-validator"

import { RentalStatus } from "@/database/entities/rental.entity.js"
import { IsSortField } from "@/shared/decorators/index.js"
import { PaginationDto } from "@/shared/pagination/pagination.dto.js"

import { IsDate } from "../decorators/index.js"
import { SortField } from "../rentals.types.js"

export class FindRentalsDto extends PaginationDto {
  @ApiProperty({ description: "Минимальные дата и время начала проката." })
  @IsOptional()
  @IsDate()
  startTime?: Date

  @ApiPropertyOptional({ example: RentalStatus.Active, description: "Статус проката." })
  @IsOptional()
  @IsEnum(RentalStatus)
  status?: RentalStatus

  @IsOptional()
  @IsSortField(SortField, SortField.StartTime)
  sort?: SortField
}
