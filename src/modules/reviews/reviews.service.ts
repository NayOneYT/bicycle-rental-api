import { Injectable } from "@nestjs/common"
import { DataSource } from "typeorm"

import { RentalStatus } from "@/database/entities/rental.entity.js"
import { Review } from "@/database/entities/review.entity.js"
import { AppError, AppErrorType } from "@/shared/errors/app.error.js"

import { BicyclesService } from "../bicycles/bicycles.service.js"
import { RentalsService } from "../rentals/rentals.service.js"
import { CreateReviewDto, FindBicycleReviewsDto } from "./dto/index.js"
import { ReviewsRepository } from "./reviews.repository.js"

@Injectable()
export class ReviewsService {
  constructor(
    private readonly reviewsRepository: ReviewsRepository,
    private readonly dataSource: DataSource,
    private readonly bicyclesService: BicyclesService,
    private readonly rentalsService: RentalsService
  ) {}

  async findMany(dto: FindBicycleReviewsDto) {
    return this.dataSource.transaction(async (manager) => {
      const bicycle = await this.bicyclesService.findOne(dto.bicycleId, manager)
      if (!bicycle) throw new AppError(AppErrorType.NotFound, "Bicycle not found")
      return this.reviewsRepository.findByBicycleId({
        take: dto.limit,
        skip: dto.limit * (dto.page - 1),
        order: dto.order,
        bicycleId: dto.bicycleId,
        rating: dto.rating,
        sort: dto.sort
      })
    })
  }

  async create(userId: number, dto: CreateReviewDto) {
    return this.dataSource.transaction(async (manager) => {
      const [rental, existingReview] = await Promise.all([
        this.rentalsService.findOne(dto.rentalId, manager),
        this.reviewsRepository.findByRentalId(dto.rentalId, manager)
      ])
      if (!rental) throw new AppError(AppErrorType.NotFound, "Rental not found")
      if (rental.user.id !== userId)
        throw new AppError(AppErrorType.Forbidden, "You can only leave reviews for your own rentals.")
      if (existingReview) throw new AppError(AppErrorType.Conflict, "A review has already been left for this rental.")
      if (rental.status !== RentalStatus.Completed)
        throw new AppError(AppErrorType.Conflict, "You can only leave a review for a completed rental.")
      const review = new Review()
      review.rating = dto.rating
      review.comment = dto.comment
      review.rental = rental
      return this.reviewsRepository.save(review, manager)
    })
  }
}
