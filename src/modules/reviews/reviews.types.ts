import { PaginationParams } from "@/shared/pagination/pagination.types.js"

export enum SortField {
  Rating = "rating",
  UpdatedAt = "updatedAt"
}

export interface ReviewResponse {
  id: number
  rating: number
  comment: string
  createdAt: Date
  updatedAt: Date
  author: { username: string }
}

export interface FindByBicycleIdParams extends PaginationParams {
  bicycleId: number
  rating?: number
  sort?: SortField
}
