import { Body, Controller, Get, Param, ParseIntPipe, Post, Query, Req, UseGuards } from "@nestjs/common"
import { ReviewsService } from "./reviews.service.js"
import { FindBicycleReviewsDto, CreateReviewDto } from "./dto/index.js"
import { ApiBearerAuth } from "@nestjs/swagger"
import { JwtAccessGuard } from "../auth-security/guards/jwt-access.guard.js"
import { JwtAccessRequestUser } from "../auth-security/auth-security.types.js"

@Controller()
export class ReviewsController {
  constructor(private readonly reviewsService: ReviewsService) {}

  @Get("bicycles/:bicycleId/reviews")
  async findMany(@Param("bicycleId", ParseIntPipe) bicycleId: number, @Query() dto: FindBicycleReviewsDto) {
    return {
      reviews: (await this.reviewsService.findMany(bicycleId, dto)).map((review) => ({
        id: review.id,
        rating: review.rating,
        comment: review.comment,
        createdAt: review.createdAt,
        updatedAt: review.updatedAt,
        author: { username: review.rental.user.username }
      }))
    }
  }

  @ApiBearerAuth()
  @UseGuards(JwtAccessGuard)
  @Post("rentals/:rentalId/review")
  async create(
    @Req() req: { user: JwtAccessRequestUser },
    @Param("rentalId", ParseIntPipe) rentalId: number,
    @Body() dto: CreateReviewDto
  ) {
    const { rental, ...data } = await this.reviewsService.create(req.user.id, rentalId, dto)
    return { rentalId: rental.id, data }
  }
}
