import { ApiProperty } from "@nestjs/swagger"

import { IsId } from "@/shared/decorators/index.js"

import { IsDate } from "../decorators/index.js"

export class CreateRentalDto {
  @ApiProperty({ description: "ID велосипеда." })
  @IsId()
  bicycleId: number

  @ApiProperty({ description: "Дата и время начала проката." })
  @IsDate()
  startTime: Date

  @ApiProperty({ description: "Дата и время конца проката." })
  @IsDate()
  endTime: Date
}
