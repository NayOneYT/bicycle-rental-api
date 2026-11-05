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
import { ApiBearerAuth, ApiOperation, ApiTags } from "@nestjs/swagger"

import { User } from "@/database/entities/user.entity.js"
import { ApiParamId } from "@/shared/decorators/index.js"
import { PaginationResponse } from "@/shared/pagination/pagination.types.js"

import { AdminGuard, JwtAccessGuard } from "../auth-security/guards/index.js"
import { CreateUserDto, FindUsersDto, UpdateUserDto } from "./dto/index.js"
import { discardThePassword } from "./user.mapper.js"
import { UsersService } from "./users.service.js"

@ApiTags("Пользователи")
@ApiBearerAuth()
@UseGuards(JwtAccessGuard, AdminGuard)
@Controller("users")
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @ApiOperation({
    summary: "(Администраторы) Создать пользователя",
    description:
      "Создает и возвращает нового пользователя в системе, если переданы незанятые username и email. Пользователю можно присвоить роль."
  })
  @Post()
  async create(@Body() dto: CreateUserDto) {
    const user = discardThePassword(await this.usersService.create(dto))
    return { user }
  }

  @ApiOperation({
    summary: "(Администраторы) Получить пользователя",
    description: "Возвращает пользователя по указанному ID."
  })
  @ApiParamId("ID пользователя.")
  @Get(":id")
  async findOne(@Param("id", ParseIntPipe) id: number) {
    const user = discardThePassword(await this.usersService.findOne(id))
    return { user }
  }

  @ApiOperation({
    summary: "(Администраторы) Получить пользователей",
    description: "Возвращает постраничный список пользователей с возможностью фильтрации по роли."
  })
  @Get()
  async findMany(@Query() dto: FindUsersDto): Promise<PaginationResponse<User>> {
    const [users, total] = await this.usersService.findMany(dto)
    return { data: users, meta: { total, page: dto.page, limit: dto.limit } }
  }

  @ApiOperation({
    summary: "(Администраторы) Обновить пользователя",
    description:
      "Обновляет переданные поля пользователя по указанному ID и возвращает обновленного пользователя. При изменении username или email проверяется их занятость."
  })
  @ApiParamId("ID пользователя.")
  @Patch(":id")
  async update(@Param("id", ParseIntPipe) id: number, @Body() dto: UpdateUserDto) {
    const user = discardThePassword(await this.usersService.update(id, dto))
    return { user }
  }

  @ApiOperation({
    summary: "(Администраторы) Удалить пользователя",
    description: "Удаляет пользователя из системы по указанному ID вместе со связанными сессиями."
  })
  @ApiParamId("ID пользователя.")
  @HttpCode(HttpStatus.NO_CONTENT)
  @Delete(":id")
  delete(@Param("id", ParseIntPipe) id: number) {
    return this.usersService.delete(id)
  }
}
