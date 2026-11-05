import { UserRole } from "@/database/entities/user.entity.js"
import { PaginationParams } from "@/shared/pagination/pagination.types.js"

export interface FindManyParams extends PaginationParams {
  role?: UserRole
}
