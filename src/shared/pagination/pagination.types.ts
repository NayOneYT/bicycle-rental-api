import { SortOrder } from "./pagination.dto.js"

export interface PaginationResponse<T> {
  data: T[]
  meta: {
    total: number
    page: number
    limit: number
  }
}

export interface PaginationParams {
  take: number
  skip: number
  order: SortOrder
}
