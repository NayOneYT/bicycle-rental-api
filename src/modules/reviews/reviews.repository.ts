import { Injectable } from "@nestjs/common"
import { InjectRepository } from "@nestjs/typeorm"
import { EntityManager, Repository } from "typeorm"

import { Review } from "@/database/entities/review.entity.js"

import { FindByBicycleIdParams } from "./reviews.types.js"

@Injectable()
export class ReviewsRepository {
  constructor(@InjectRepository(Review) private readonly repository: Repository<Review>) {}

  findByBicycleId(params: FindByBicycleIdParams) {
    return this.repository.findAndCount({
      where: {
        rental: {
          bicycle: { id: params.bicycleId }
        },
        ...(params.rating ? { rating: params.rating } : {})
      },
      relations: { rental: { user: true } },
      take: params.take,
      skip: params.skip,
      order: params.sort ? { [params.sort]: params.order } : { id: params.order }
    })
  }

  findByRentalId(rentalId: number, manager: EntityManager) {
    return manager.findOne(Review, { where: { rental: { id: rentalId } } })
  }

  save(review: Review, manager: EntityManager) {
    return manager.save(Review, review)
  }
}
