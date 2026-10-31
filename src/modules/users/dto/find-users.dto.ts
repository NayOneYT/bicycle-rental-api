import { UserRole } from "@/database/entities/user.entity.js"
import { Type } from "class-transformer"
import { IsEnum, IsInt, IsOptional, IsPositive } from "class-validator"

export class FindUsersDto {
  @IsOptional()
  @IsEnum(UserRole)
  role?: UserRole

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @IsPositive()
  limit: number = 10

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @IsPositive()
  page: number = 1
}
