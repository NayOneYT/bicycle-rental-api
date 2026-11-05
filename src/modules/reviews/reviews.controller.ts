import { Body, Controller, Get, Post, Query, Req, UseGuards } from "@nestjs/common"
import { ApiBearerAuth } from "@nestjs/swagger"

import { PaginationResponse } from "@/shared/pagination/pagination.types.js"

import { JwtAccessRequestUser } from "../auth-security/auth-security.types.js"
import { JwtAccessGuard } from "../auth-security/guards/jwt-access.guard.js"
import { CreateReviewDto, FindBicycleReviewsDto } from "./dto/index.js"
import { ReviewsService } from "./reviews.service.js"
import { ReviewResponse } from "./reviews.types.js"

@Controller("reviews")
export class ReviewsController {
  constructor(private readonly reviewsService: ReviewsService) {}

  @Get()
  async findMany(@Query() dto: FindBicycleReviewsDto): Promise<PaginationResponse<ReviewResponse>> {
    const [reviews, total] = await this.reviewsService.findMany(dto)
    return {
      data: reviews.map((review) => ({
        id: review.id,
        rating: review.rating,
        comment: review.comment,
        createdAt: review.createdAt,
        updatedAt: review.updatedAt,
        author: { username: review.rental.user.username }
      })),
      meta: { total, page: dto.page, limit: dto.limit }
    }
  }

  @ApiBearerAuth()
  @UseGuards(JwtAccessGuard)
  @Post()
  async create(@Req() req: { user: JwtAccessRequestUser }, @Body() dto: CreateReviewDto) {
    const { rental, ...data } = await this.reviewsService.create(req.user.id, dto)
    return { rentalId: rental.id, data }
  }
}
