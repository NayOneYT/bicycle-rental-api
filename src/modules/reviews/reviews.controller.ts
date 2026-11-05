import { Body, Controller, Get, Post, Query, Req, UseGuards } from "@nestjs/common"
import { ApiBearerAuth, ApiCreatedResponse, ApiOkResponse, ApiOperation, ApiTags } from "@nestjs/swagger"

import { ApiUnauthorizedError, ApiValidationError } from "@/shared/decorators/index.js"
import { PaginationResponse } from "@/shared/pagination/pagination.types.js"

import { JwtAccessRequestUser } from "../auth-security/auth-security.types.js"
import { JwtAccessGuard } from "../auth-security/guards/jwt-access.guard.js"
import { CreateReviewDto, FindBicycleReviewsDto } from "./dto/index.js"
import { ReviewsService } from "./reviews.service.js"
import { ReviewResponse } from "./reviews.types.js"

@ApiTags("Отзывы")
@Controller("reviews")
export class ReviewsController {
  constructor(private readonly reviewsService: ReviewsService) {}

  @ApiOperation({
    summary: "(Все) Получить отзывы",
    description:
      "Возвращает постраничный список отзывов на велосипед с переданным ID с возможностью фильтрации по оценке."
  })
  @ApiOkResponse({
    description: "Постраничный список отзывов",
    examples: {
      reviewsFound: {
        summary: "Отзывы найдены",
        value: {
          data: [
            {
              id: 1,
              rating: 5,
              comment: "Высший класс.",
              createdAt: "2026-11-05T19:43:38.319Z",
              updatedAt: "2026-11-05T19:43:38.319Z",
              author: {
                username: "johndoe"
              }
            },
            {
              id: 2,
              rating: 4,
              comment: "Неплохо.",
              createdAt: "2026-11-05T23:41:12.352Z",
              updatedAt: "2026-11-05T23:41:12.352Z",
              author: {
                username: "username"
              }
            }
          ],
          meta: {
            total: 2,
            page: 1,
            limit: 10
          }
        }
      },
      reviewsNotFound: {
        summary: "Отзывы не найдены",
        value: {
          data: [],
          meta: {
            total: 0,
            page: 1,
            limit: 10
          }
        }
      }
    }
  })
  @ApiValidationError()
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
  @ApiOperation({
    summary: "(Пользователи) Создать отзыв",
    description:
      "Создает и возвращает отзыв в системе на прокат с переданным ID. Доступно только пользователю создавшему прокат по его завершению."
  })
  @ApiCreatedResponse({
    description: "Отзыв успешно создан",
    example: {
      rentalId: 1,
      data: {
        id: 1,
        rating: 5,
        comment: "Высший класс.",
        createdAt: "2026-11-05T19:43:38.319Z",
        updatedAt: "2026-11-05T19:43:38.319Z"
      }
    }
  })
  @ApiUnauthorizedError()
  @ApiValidationError()
  @UseGuards(JwtAccessGuard)
  @Post()
  async create(@Req() req: { user: JwtAccessRequestUser }, @Body() dto: CreateReviewDto) {
    const { rental, ...data } = await this.reviewsService.create(req.user.id, dto)
    return { rentalId: rental.id, data }
  }
}
