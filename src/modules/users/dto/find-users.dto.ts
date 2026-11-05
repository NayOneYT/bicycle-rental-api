import { IsEnum, IsOptional } from "class-validator"

import { UserRole } from "@/database/entities/user.entity.js"
import { PaginationDto } from "@/shared/pagination/pagination.dto.js"

export class FindUsersDto extends PaginationDto {
  @IsOptional()
  @IsEnum(UserRole)
  role?: UserRole
}
