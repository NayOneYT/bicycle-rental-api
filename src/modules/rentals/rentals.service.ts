import { Injectable } from "@nestjs/common"
import { DataSource, EntityManager } from "typeorm"

import { BicycleStatus } from "@/database/entities/bicycle.entity.js"
import { Rental, RentalStatus } from "@/database/entities/rental.entity.js"
import { AppError, AppErrorType } from "@/shared/errors/app.error.js"

import { BicyclesService } from "../bicycles/bicycles.service.js"
import { UsersService } from "../users/users.service.js"
import { CreateRentalDto, FindRentalsDto } from "./dto/index.js"
import { RentalsRepository } from "./rentals.repository.js"

@Injectable()
export class RentalsService {
  constructor(
    private readonly rentalsRepository: RentalsRepository,
    private readonly dataSource: DataSource,
    private readonly bicyclesService: BicyclesService,
    private readonly usersService: UsersService
  ) {}

  findOne(id: number, manager: EntityManager) {
    return this.rentalsRepository.findById(id, manager)
  }

  findMany(dto: FindRentalsDto) {
    return this.rentalsRepository.findMany({
      take: dto.limit,
      skip: dto.limit * (dto.page - 1),
      order: dto.order,
      startTime: dto.startTime,
      status: dto.status,
      sort: dto.sort
    })
  }

  myRentals(userId: number, dto: FindRentalsDto) {
    return this.rentalsRepository.findMany({
      take: dto.limit,
      skip: dto.limit * (dto.page - 1),
      order: dto.order,
      startTime: dto.startTime,
      status: dto.status,
      sort: dto.sort,
      userId: userId
    })
  }

  create(userId: number, dto: CreateRentalDto) {
    if (dto.startTime.getTime() < Date.now())
      throw new AppError(AppErrorType.BadRequest, "Cannot start a rental in the past.")
    if (dto.endTime.getTime() <= dto.startTime.getTime())
      throw new AppError(AppErrorType.BadRequest, "A rental cannot end before it begins.")
    return this.dataSource.transaction(async (manager) => {
      const [user, bicycle] = await Promise.all([
        this.usersService.findById(userId, manager),
        this.bicyclesService.findOne(dto.bicycleId, manager)
      ])
      if (!user) throw new AppError(AppErrorType.NotFound, "User not found.")
      if (!bicycle) throw new AppError(AppErrorType.NotFound, "Bicycle not found.")
      const rental = new Rental()
      rental.user = user
      rental.bicycle = bicycle
      rental.startTime = dto.startTime
      rental.endTime = dto.endTime
      const overlappingRental = await this.rentalsRepository.findOverlapping(bicycle.id, dto.startTime, dto.endTime)
      if (overlappingRental)
        throw new AppError(AppErrorType.Conflict, "Time overlap with another rental.", {
          rental: { startTime: overlappingRental.startTime, endTime: overlappingRental.endTime }
        })

      const { user: saveUser, bicycle: saveBicycle, ...data } = await this.rentalsRepository.save(rental, manager)
      return { user: saveUser.id, bicycle: saveBicycle.id, ...data }
    })
  }

  async cancel(userId: number, id: number) {
    return this.dataSource.transaction(async (manager) => {
      const rental = await this.rentalsRepository.findById(id, manager)
      if (!rental) throw new AppError(AppErrorType.NotFound, "Rental not found")
      if (rental.user.id !== userId) throw new AppError(AppErrorType.Forbidden, "You can only cancel your own rentals.")
      if (rental.status !== RentalStatus.Active)
        throw new AppError(AppErrorType.Conflict, "Only active rentals can be cancelled.")
      const [previousRental] = await this.rentalsRepository.findPreviousRentalForBicycle(
        rental.bicycle.id,
        rental.startTime,
        manager
      )
      const now = new Date()
      if (
        now >= rental.startTime &&
        now <= rental.endTime &&
        previousRental?.status !== RentalStatus.Active &&
        rental.bicycle.status === BicycleStatus.Rented
      )
        throw new AppError(AppErrorType.Conflict, "An active rental cannot be cancelled.")
      rental.status = RentalStatus.Cancelled
      await this.rentalsRepository.save(rental, manager)
    })
  }

  async start(id: number) {
    return this.dataSource.transaction(async (manager) => {
      const rental = await this.rentalsRepository.findById(id, manager)
      if (!rental) throw new AppError(AppErrorType.NotFound, "Rental not found")
      if (rental.status !== RentalStatus.Active)
        throw new AppError(AppErrorType.Conflict, "Only active rentals can be started.")
      const now = new Date()
      if (rental.startTime > now) throw new AppError(AppErrorType.Conflict, "Cannot start a rental ahead of schedule.")
      if (rental.endTime <= now) throw new AppError(AppErrorType.Conflict, "Cannot start an expired rental.")
      if (rental.bicycle.status !== BicycleStatus.Available)
        throw new AppError(AppErrorType.Conflict, "This bicycle is currently unavailable.")
      await this.bicyclesService.updateStatus(rental.bicycle.id, BicycleStatus.Rented, manager)
    })
  }

  async complete(id: number) {
    return this.dataSource.transaction(async (manager) => {
      const rental = await this.rentalsRepository.findById(id, manager)
      if (!rental) throw new AppError(AppErrorType.NotFound, "Rental not found")
      if (rental.status !== RentalStatus.Active)
        throw new AppError(AppErrorType.Conflict, "Only active rentals can be completed.")
      const now = new Date()
      if (rental.startTime > now || rental.bicycle.status !== BicycleStatus.Rented)
        throw new AppError(AppErrorType.Conflict, "First need to start the rental.")
      rental.status = RentalStatus.Completed
      rental.endTime = now
      await Promise.all([
        this.rentalsRepository.save(rental, manager),
        this.bicyclesService.updateStatus(rental.bicycle.id, BicycleStatus.Available, manager)
      ])
    })
  }
}
