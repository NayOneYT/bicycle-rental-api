import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  Req,
  UseGuards
} from "@nestjs/common"
import { ApiBearerAuth } from "@nestjs/swagger"

import { JwtAccessRequestUser } from "../auth-security/auth-security.types.js"
import { AdminGuard, JwtAccessGuard } from "../auth-security/guards/index.js"
import { CreateRentalDto, FindRentalsDto } from "./dto/index.js"
import { RentalsService } from "./rentals.service.js"

@Controller("rentals")
export class RentalsController {
  constructor(private readonly rentalsService: RentalsService) {}

  @ApiBearerAuth()
  @UseGuards(JwtAccessGuard, AdminGuard)
  @Get()
  async findMany(@Query() dto: FindRentalsDto) {
    return { rentals: await this.rentalsService.findMany(dto) }
  }

  @ApiBearerAuth()
  @UseGuards(JwtAccessGuard)
  @Get("my")
  async myRentals(@Req() req: { user: JwtAccessRequestUser }, @Query() dto: FindRentalsDto) {
    return { rentals: await this.rentalsService.myRentals(req.user.id, dto) }
  }

  @ApiBearerAuth()
  @UseGuards(JwtAccessGuard)
  @Post()
  create(@Req() req: { user: JwtAccessRequestUser }, @Body() dto: CreateRentalDto) {
    return this.rentalsService.create(req.user.id, dto)
  }

  @ApiBearerAuth()
  @UseGuards(JwtAccessGuard)
  @HttpCode(HttpStatus.NO_CONTENT)
  @Patch(":id/cancel")
  cancel(@Req() req: { user: JwtAccessRequestUser }, @Param("id", ParseIntPipe) id: number) {
    return this.rentalsService.cancel(req.user.id, id)
  }

  @ApiBearerAuth()
  @UseGuards(JwtAccessGuard, AdminGuard)
  @HttpCode(HttpStatus.NO_CONTENT)
  @Patch(":id/start")
  start(@Param("id", ParseIntPipe) id: number) {
    return this.rentalsService.start(id)
  }

  @ApiBearerAuth()
  @UseGuards(JwtAccessGuard, AdminGuard)
  @HttpCode(HttpStatus.NO_CONTENT)
  @Patch(":id/complete")
  complete(@Param("id", ParseIntPipe) id: number) {
    return this.rentalsService.complete(id)
  }
}
