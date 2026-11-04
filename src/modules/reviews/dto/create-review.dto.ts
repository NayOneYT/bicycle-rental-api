import { IsString, MaxLength } from "class-validator"

import { IsRating } from "../decorators/is-rating.decorator.js"

export class CreateReviewDto {
  @IsRating()
  rating: number

  @IsString()
  @MaxLength(500)
  comment: string
}
