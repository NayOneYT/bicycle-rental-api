import { Injectable } from "@nestjs/common"
import { InjectRepository } from "@nestjs/typeorm"
import { EntityManager, LessThan, MoreThan, MoreThanOrEqual, Not, Repository } from "typeorm"

import { Rental, RentalStatus } from "@/database/entities/rental.entity.js"

import { FindManyParams } from "./rentals.types.js"

@Injectable()
export class RentalsRepository {
  constructor(@InjectRepository(Rental) private readonly repository: Repository<Rental>) {}

  findById(id: number, manager: EntityManager) {
    return manager.findOne(Rental, {
      where: { id },
      relations: { user: true, bicycle: true },
      lock: { mode: "pessimistic_write" }
    })
  }

  findPreviousRentalForBicycle(bicycleId: number, startTime: Date, manager: EntityManager) {
    return manager.find(Rental, {
      where: { bicycle: { id: bicycleId }, startTime: LessThan(startTime) },
      order: { startTime: "DESC" },
      take: 1
    })
  }

  findMany(params: FindManyParams) {
    return this.repository.findAndCount({
      where: {
        ...(params.userId ? { user: { id: params.userId } } : {}),
        ...(params.startTime ? { startTime: MoreThanOrEqual(params.startTime) } : {}),
        ...(params.status ? { status: params.status } : {})
      },
      relations: { user: true, bicycle: true },
      loadRelationIds: true,
      take: params.take,
      skip: params.skip,
      order: params.sort ? { [params.sort]: params.order } : { id: params.order }
    })
  }

  findOverlapping(bicycleId: number, startTime: Date, endTime: Date) {
    return this.repository.findOne({
      where: {
        bicycle: { id: bicycleId },
        startTime: LessThan(endTime),
        endTime: MoreThan(startTime),
        status: Not(RentalStatus.Cancelled)
      }
    })
  }

  save(rental: Rental, manager: EntityManager) {
    return manager.save(Rental, rental)
  }
}
