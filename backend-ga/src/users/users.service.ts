import { Injectable, BadRequestException, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import * as bcrypt from 'bcrypt';
import { QueryUsersDto } from './dto/query-users.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  constructor(
    private prisma: PrismaService,
  ) {}

  private sanitizeString(s: string) {
    return s.replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  async create(data: CreateUserDto) {
    const payload = {
      usuario: this.sanitizeString(data.usuario),
      correo: this.sanitizeString(data.correo),
      nombre: this.sanitizeString(data.nombre),
      apellidoPaterno: this.sanitizeString(data.apellidoPaterno),
      apellidoMaterno: this.sanitizeString(data.apellidoMaterno),
      tipoUsuario: this.sanitizeString(data.tipoUsuario),
      contrasena: await bcrypt.hash(data.contrasena, 10),
    };

    const allowed = ['administrador','cliente','usuario','director'];
    if (!allowed.includes(payload.tipoUsuario)) {
      throw new BadRequestException('tipoUsuario inválido');
    }

    const user = await this.prisma.user.create({
      data: payload,
    });

    return { id: user.id, correo: user.correo, usuario: user.usuario };
  }

  async findAll(query: QueryUsersDto) {
    const { page, pageSize, search } = query;

    const where = search ? {
      OR: [
        { usuario: { contains: search } },
        { correo: { contains: search } },
        { nombre: { contains: search } },
        { apellidoPaterno: { contains: search } },
        { apellidoMaterno: { contains: search } },
      ],
    } : {};

    const [data, total] = await this.prisma.$transaction([
      this.prisma.user.findMany({
        where,
        skip: (page - 1) * pageSize,
        take: pageSize,
        orderBy: { id: 'asc' },
        select: {
          id: true,
          usuario: true,
          correo: true,
          nombre: true,
          apellidoPaterno: true,
          apellidoMaterno: true,
          tipoUsuario: true,
          createdAt: true,
          updatedAt: true,
          roles: { select: { role: { select: { id: true, name: true } } } },
        },
      }),
      this.prisma.user.count({ where }),
    ])

    return {
      data,
      total,
      page,
      pageSize,
    };
  }

  async findOne(id: number) {
    const user = await this.prisma.user.findUnique({
      where: { id },
      include: { roles: { include: { role: true } } },
    });
    if (!user) throw new NotFoundException('Usuario no encontrado');
    return user;
  }

  async update(id: number, data: Partial<CreateUserDto>) {
    const exists = await this.prisma.user.findUnique({ where: { id } });
    if (!exists) {
      throw new NotFoundException(`Usuario con id ${id} no encontrado`);
    }

    const updateData: any = {};

    if (data.usuario) updateData.usuario = this.sanitizeString(data.usuario);
    if (data.correo) updateData.correo = this.sanitizeString(data.correo);
    if (data.nombre) updateData.nombre = this.sanitizeString(data.nombre);
    if (data.apellidoPaterno) updateData.apellidoPaterno = this.sanitizeString(data.apellidoPaterno);
    if (data.apellidoMaterno) updateData.apellidoMaterno = this.sanitizeString(data.apellidoMaterno);
    if (data.tipoUsuario) updateData.tipoUsuario = this.sanitizeString(data.tipoUsuario);

    if (data.contrasena && data.contrasena.trim() !== '') {
      updateData.contrasena = await bcrypt.hash(data.contrasena, 10);
    }

    return this.prisma.user.update({
      where: { id },
      data: updateData,
      select: {
        id: true,
        usuario: true,
        correo: true,
        nombre: true,
        apellidoPaterno: true,
        apellidoMaterno: true,
        tipoUsuario: true,
        createdAt: true,
        updatedAt: true,
      },
    });
  }


  async remove(id: number) {
    return this.prisma.user.delete({ where: { id } });
  }


  async findByCorreo(correo: string) {
    return this.prisma.user.findUnique({ where: { correo } });
  }
}

