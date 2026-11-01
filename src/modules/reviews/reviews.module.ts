import { Review } from "@/database/entities/review.entity.js"
import { Module } from "@nestjs/common"
import { TypeOrmModule } from "@nestjs/typeorm"
import { BicyclesModule } from "../bicycles/bicycles.module.js"
import { ReviewsController } from "./reviews.controller.js"
import { ReviewsService } from "./reviews.service.js"
import { ReviewsRepository } from "./reviews.repository.js"
import { RentalsModule } from "../rentals/rentals.module.js"

@Module({
  imports: [TypeOrmModule.forFeature([Review]), BicyclesModule, RentalsModule],
  controllers: [ReviewsController],
  providers: [ReviewsService, ReviewsRepository]
})
export class ReviewsModule {}
