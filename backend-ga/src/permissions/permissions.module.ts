import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { PermissionsService } from './permissions.service';

@Module({
  imports: [PrismaModule],
  controllers: [],
  providers: [PermissionsService],
})
export class PermissionsModule {}