import { ApiProperty } from "@nestjs/swagger"
import { MaxLength } from "class-validator"

import { IsNotEmptyString } from "@/shared/decorators/index.js"
import { IsId } from "@/shared/decorators/is-id.decorator.js"

import { IsRating } from "../decorators/index.js"

export class CreateReviewDto {
  @ApiProperty({ description: "ID проката." })
  @IsId()
  rentalId: number

  @IsRating()
  rating: number

  @ApiProperty({ example: "Высший класс.", description: "Комментарий к прокату.", minLength: 1, maxLength: 500 })
  @IsNotEmptyString()
  @MaxLength(500)
  comment: string
}
