import { Module } from "@nestjs/common"
import { TypeOrmModule } from "@nestjs/typeorm"

import { Review } from "@/database/entities/review.entity.js"

import { BicyclesModule } from "../bicycles/bicycles.module.js"
import { RentalsModule } from "../rentals/rentals.module.js"
import { ReviewsController } from "./reviews.controller.js"
import { ReviewsRepository } from "./reviews.repository.js"
import { ReviewsService } from "./reviews.service.js"

@Module({
  imports: [TypeOrmModule.forFeature([Review]), BicyclesModule, RentalsModule],
  controllers: [ReviewsController],
  providers: [ReviewsService, ReviewsRepository]
})
export class ReviewsModule {}
