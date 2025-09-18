import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class RolesService {
  constructor(private prisma: PrismaService) {}

  create(name: string, description?: string) {
    return this.prisma.role.create({ data: { name, description }});
  }

  findAll() {
    return this.prisma.role.findMany({ include: { permissions: { include: { permission: true } } } });
  }
}