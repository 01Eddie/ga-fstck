import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { UserController } from './controller/user.controller';
import { UserService } from './services/user.service';

@Module({
  imports: [PrismaModule], //import prisma module to use prisma service in your module
  controllers: [UserController],
  providers: [UserService],
})
export class UserModule {}