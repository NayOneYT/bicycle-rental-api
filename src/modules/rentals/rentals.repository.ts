import { Injectable } from "@nestjs/common"
import { InjectRepository } from "@nestjs/typeorm"
import { EntityManager, LessThan, MoreThan, MoreThanOrEqual, Not, Repository } from "typeorm"

import { Rental, RentalStatus } from "@/database/entities/rental.entity.js"

import { FindRentalsDto } from "./dto/find-rentals.dto.js"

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

  findMany(dto: FindRentalsDto, userId?: number) {
    return this.repository.findAndCount({
      where: {
        ...(userId ? { user: { id: userId } } : {}),
        ...(dto.startTime ? { startTime: MoreThanOrEqual(dto.startTime) } : {}),
        ...(dto.status ? { status: dto.status } : {})
      },
      relations: { user: true, bicycle: true },
      loadRelationIds: true,
      take: dto.limit,
      skip: dto.limit * (dto.page - 1),
      order: dto.sort ? { [dto.sort]: dto.order } : { id: dto.order }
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
