import { IsOptional } from "class-validator"

import { UserRole } from "@/database/entities/user.entity.js"
import { PaginationDto } from "@/shared/pagination/pagination.dto.js"

import { IsUserRole } from "../decorators/index.js"

export class FindUsersDto extends PaginationDto {
  @IsOptional()
  @IsUserRole()
  role?: UserRole
}
