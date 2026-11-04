import { IsString, MaxLength } from "class-validator"

import { IsId } from "@/shared/decorators/is-id.decorator.js"

import { IsRating } from "../decorators/is-rating.decorator.js"

export class CreateReviewDto {
  @IsId()
  rentalId: number

  @IsRating()
  rating: number

  @IsString()
  @MaxLength(500)
  comment: string
}
