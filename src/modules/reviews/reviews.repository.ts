import { Injectable } from "@nestjs/common"
import { InjectRepository } from "@nestjs/typeorm"
import { EntityManager, Repository } from "typeorm"

import { Review } from "@/database/entities/review.entity.js"

import { FindBicycleReviewsDto } from "./dto/index.js"

@Injectable()
export class ReviewsRepository {
  constructor(@InjectRepository(Review) private readonly repository: Repository<Review>) {}

  findByBicycleId(bicycleId: number, dto: FindBicycleReviewsDto) {
    return this.repository.findAndCount({
      where: {
        rental: {
          bicycle: { id: bicycleId }
        },
        ...(dto.rating ? { rating: dto.rating } : {})
      },
      relations: { rental: { user: true } },
      take: dto.limit,
      skip: dto.limit * (dto.page - 1),
      order: dto.sort ? { [dto.sort]: dto.order } : { id: dto.order }
    })
  }

  findByRentalId(rentalId: number, manager: EntityManager) {
    return manager.findOne(Review, { where: { rental: { id: rentalId } } })
  }

  save(review: Review, manager: EntityManager) {
    return manager.save(Review, review)
  }
}
