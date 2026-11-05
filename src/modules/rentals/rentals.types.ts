import { RentalStatus } from "@/database/entities/rental.entity.js"
import { PaginationParams } from "@/shared/pagination/pagination.types.js"

export enum SortField {
  StartTime = "startTime",
  Status = "status"
}

export interface FindManyParams extends PaginationParams {
  startTime?: Date
  status?: RentalStatus
  sort?: SortField
  userId?: number
}
