import { Injectable } from "@nestjs/common"
import { EntityManager } from "typeorm"

import { Bicycle, BicycleStatus } from "@/database/entities/bicycle.entity.js"
import { AppError, AppErrorType } from "@/shared/errors/app.error.js"

import { BicyclesRepository } from "./bicycles.repository.js"
import { CreateBicycleDto, FindBicyclesDto, UpdateBicycleDto } from "./dto/index.js"

@Injectable()
export class BicyclesService {
  constructor(private readonly bicyclesRepository: BicyclesRepository) {}

  findMany(dto: FindBicyclesDto) {
    return this.bicyclesRepository.findMany({
      take: dto.limit,
      skip: dto.limit * (dto.page - 1),
      order: dto.order,
      model: dto.model,
      location: dto.location,
      status: dto.status,
      sort: dto.sort
    })
  }

  async create(dto: CreateBicycleDto) {
    const bicycle = new Bicycle()
    bicycle.model = dto.model
    bicycle.location = dto.location
    bicycle.pricePerHour = dto.pricePerHour
    return this.bicyclesRepository.save(bicycle)
  }

  async update(id: number, dto: UpdateBicycleDto) {
    const bicycle = await this.bicyclesRepository.findById(id)
    if (!bicycle) throw new AppError(AppErrorType.NotFound, "Bicycle not found")
    if (dto.model) bicycle.model = dto.model
    if (dto.location) bicycle.location = dto.location
    if (dto.pricePerHour) bicycle.pricePerHour = dto.pricePerHour
    return this.bicyclesRepository.save(bicycle)
  }

  async delete(id: number) {
    const result = await this.bicyclesRepository.deleteById(id)
    if (!result.affected) throw new AppError(AppErrorType.NotFound, "Bicycle not found")
  }

  async updateStatus(id: number, status: BicycleStatus, manager: EntityManager) {
    const result = await this.bicyclesRepository.updateStatus(id, status, manager)
    if (!result.affected) throw new AppError(AppErrorType.NotFound, "Bicycle not found")
  }

  findOne(id: number, manager: EntityManager) {
    return this.bicyclesRepository.findById(id, manager)
  }
}
