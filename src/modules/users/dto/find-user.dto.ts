import { IsOptional, IsInt, IsPositive } from "class-validator"
import { Type } from "class-transformer"
import { IsUsername, IsEmail } from "@/shared/decorators/index.js"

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
