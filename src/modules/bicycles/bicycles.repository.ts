import { Injectable } from "@nestjs/common"
import { InjectRepository } from "@nestjs/typeorm"
import { EntityManager, ILike, Repository } from "typeorm"

import { Bicycle, BicycleStatus } from "@/database/entities/bicycle.entity.js"

import { FindBicyclesDto } from "./dto/index.js"

@Injectable()
export class BicyclesRepository {
  constructor(@InjectRepository(Bicycle) private readonly repository: Repository<Bicycle>) {}

  findById(id: number, manager?: EntityManager) {
    return manager
      ? manager.findOne(Bicycle, { where: { id }, lock: { mode: "pessimistic_write" } })
      : this.repository.findOneBy({ id })
  }

  findMany(dto: FindBicyclesDto) {
    return this.repository.findAndCount({
      where: {
        ...(dto.model ? { model: ILike(`%${dto.model}%`) } : {}),
        ...(dto.location ? { location: ILike(`%${dto.location}%`) } : {}),
        ...(dto.status ? { status: dto.status } : {})
      },
      take: dto.limit,
      skip: dto.limit * (dto.page - 1),
      order: dto.sort ? { [dto.sort]: dto.order } : { id: dto.order }
    })
  }

  save(bicycle: Bicycle) {
    return this.repository.save(bicycle)
  }

  deleteById(id: number) {
    return this.repository.delete(id)
  }

  updateStatus(id: number, status: BicycleStatus, manager: EntityManager) {
    return manager.update(Bicycle, id, { status })
  }
}
