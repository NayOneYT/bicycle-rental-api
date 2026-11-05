import { Injectable } from "@nestjs/common"
import { InjectRepository } from "@nestjs/typeorm"
import { EntityManager, ILike, Repository } from "typeorm"

import { Bicycle, BicycleStatus } from "@/database/entities/bicycle.entity.js"

import { FindManyParams } from "./bicycles.types.js"

@Injectable()
export class BicyclesRepository {
  constructor(@InjectRepository(Bicycle) private readonly repository: Repository<Bicycle>) {}

  findById(id: number, manager?: EntityManager) {
    return manager
      ? manager.findOne(Bicycle, { where: { id }, lock: { mode: "pessimistic_write" } })
      : this.repository.findOneBy({ id })
  }

  findMany(params: FindManyParams) {
    return this.repository.findAndCount({
      where: {
        ...(params.model ? { model: ILike(`%${params.model}%`) } : {}),
        ...(params.location ? { location: ILike(`%${params.location}%`) } : {}),
        ...(params.status ? { status: params.status } : {})
      },
      take: params.take,
      skip: params.skip,
      order: params.sort ? { [params.sort]: params.order } : { id: params.order }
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
