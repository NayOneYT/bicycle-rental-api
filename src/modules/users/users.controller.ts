import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  UseGuards
} from "@nestjs/common"
import { ApiBearerAuth } from "@nestjs/swagger"

import { User } from "@/database/entities/user.entity.js"
import { ApiParamId } from "@/shared/decorators/index.js"
import { PaginationResponse } from "@/shared/pagination/pagination.types.js"

import { AdminGuard, JwtAccessGuard } from "../auth-security/guards/index.js"
import { CreateUserDto, FindUsersDto, UpdateUserDto } from "./dto/index.js"
import { discardThePassword } from "./user.mapper.js"
import { UsersService } from "./users.service.js"

@Controller("users")
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @ApiBearerAuth()
  @UseGuards(JwtAccessGuard, AdminGuard)
  @Post()
  async create(@Body() dto: CreateUserDto) {
    const user = discardThePassword(await this.usersService.create(dto))
    return { user }
  }

  @ApiBearerAuth()
  @ApiParamId("ID пользователя.")
  @UseGuards(JwtAccessGuard, AdminGuard)
  @Get(":id")
  async findOne(@Param("id", ParseIntPipe) id: number) {
    const user = discardThePassword(await this.usersService.findOne(id))
    return { user }
  }

  @ApiBearerAuth()
  @UseGuards(JwtAccessGuard, AdminGuard)
  @Get()
  async findMany(@Query() dto: FindUsersDto): Promise<PaginationResponse<User>> {
    const [users, total] = await this.usersService.findMany(dto)
    return { data: users, meta: { total, page: dto.page, limit: dto.limit } }
  }

  @ApiBearerAuth()
  @ApiParamId("ID пользователя.")
  @UseGuards(JwtAccessGuard, AdminGuard)
  @Patch(":id")
  async update(@Param("id", ParseIntPipe) id: number, @Body() dto: UpdateUserDto) {
    const user = discardThePassword(await this.usersService.update(id, dto))
    return { user }
  }

  @ApiBearerAuth()
  @ApiParamId("ID пользователя.")
  @UseGuards(JwtAccessGuard, AdminGuard)
  @HttpCode(HttpStatus.NO_CONTENT)
  @Delete(":id")
  delete(@Param("id", ParseIntPipe) id: number) {
    return this.usersService.delete(id)
  }
}
