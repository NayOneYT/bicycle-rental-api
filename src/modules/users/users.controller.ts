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

import { AdminGuard, JwtAccessGuard } from "../auth-security/guards/index.js"
import { CreateUserDto, FindUsersDto, UpdateUserDto } from "./dto/index.js"
import { UsersService } from "./users.service.js"

@Controller("users")
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @ApiBearerAuth()
  @UseGuards(JwtAccessGuard, AdminGuard)
  @Post()
  async create(@Body() dto: CreateUserDto) {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { passwordHash, ...user } = await this.usersService.create(dto)
    return { user }
  }

  @ApiBearerAuth()
  @UseGuards(JwtAccessGuard, AdminGuard)
  @Get(":id")
  async findOne(@Param("id", ParseIntPipe) id: number) {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { passwordHash, ...user } = await this.usersService.findOne(id)
    return { user }
  }

  @ApiBearerAuth()
  @UseGuards(JwtAccessGuard, AdminGuard)
  @Get()
  async findMany(@Query() dto: FindUsersDto) {
    return { users: await this.usersService.findMany(dto) }
  }

  @ApiBearerAuth()
  @UseGuards(JwtAccessGuard, AdminGuard)
  @Patch(":id")
  async update(@Param("id", ParseIntPipe) id: number, @Body() dto: UpdateUserDto) {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { passwordHash, ...user } = await this.usersService.update(id, dto)
    return { user }
  }

  @ApiBearerAuth()
  @UseGuards(JwtAccessGuard, AdminGuard)
  @HttpCode(HttpStatus.NO_CONTENT)
  @Delete(":id")
  delete(@Param("id", ParseIntPipe) id: number) {
    return this.usersService.delete(id)
  }
}
