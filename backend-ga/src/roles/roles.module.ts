import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { RolesService } from './roles.service';

@Module({
  imports: [PrismaModule],
  controllers: [],
  providers: [RolesService],
})
export class RolesModule {}