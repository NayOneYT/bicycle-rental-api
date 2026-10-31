import {
  Body,
  Controller,
  Post,
  UseGuards,
  Get,
  Query,
  Patch,
  Param,
  ParseIntPipe,
  Delete,
  HttpCode,
  HttpStatus
} from "@nestjs/common"
import { UsersService } from "./users.service.js"
import { ApiBearerAuth } from "@nestjs/swagger"
import { JwtAccessGuard, AdminGuard } from "../auth-security/guards/index.js"
import { CreateUserDto, FindUserDto, FindUsersDto, UpdateUserDto } from "./dto/index.js"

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
  @Get("find-one")
  async findOne(@Query() dto: FindUserDto) {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { passwordHash, ...user } = await this.usersService.findOne(dto)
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
