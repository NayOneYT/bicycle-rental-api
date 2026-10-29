import { Module } from "@nestjs/common"
import { TypeOrmModule } from "@nestjs/typeorm"
import { User } from "@/database/entities/user.entity.js"
import { UsersRepository } from "./users.repository.js"

@Module({
  imports: [TypeOrmModule.forFeature([User])],
  controllers: [],
  providers: [UsersRepository],
  exports: [UsersRepository]
})
export class UsersModule {}
