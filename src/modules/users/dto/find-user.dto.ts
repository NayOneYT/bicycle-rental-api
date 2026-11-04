import { Type } from "class-transformer"
import { IsInt, IsOptional, IsPositive } from "class-validator"

import { IsEmail, IsUsername } from "@/shared/decorators/index.js"

export class FindUserDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @IsPositive()
  id?: number

  @IsOptional()
  @IsUsername()
  username?: string

  @IsOptional()
  @IsEmail()
  email?: string
}
