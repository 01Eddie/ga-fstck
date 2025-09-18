import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class PermissionsService {
  constructor(private prisma: PrismaService) {}

  create(name: string, description?: string) {
    return this.prisma.permission.create({ data: { name, description }});
  }

  findAll() {
    return this.prisma.permission.findMany();
  }
}