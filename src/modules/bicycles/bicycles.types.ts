import { BicycleStatus } from "@/database/entities/bicycle.entity.js"
import { PaginationParams } from "@/shared/pagination/pagination.types.js"

export enum SortField {
  Status = "status",
  Location = "location",
  PricePerHour = "pricePerHour"
}

export interface FindManyParams extends PaginationParams {
  model?: string
  location?: string
  status?: BicycleStatus
  sort?: SortField
}
