import { ConflictException, Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { UsersService } from "src/users/users.service";
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

async validateUser(correo: string, contrasena: string) {
    const user = await this.usersService.findByCorreo(correo);
    if (!user) throw new UnauthorizedException('Credenciales inválidas');

    const match = await bcrypt.compare(contrasena, user.contrasena);
    if (!match) throw new UnauthorizedException('Credenciales inválidas');

    const { contrasena: _, ...result } = user;
    return result;
  }

  async login(user: any) {
    const payload = { sub: user.id, correo: user.correo, tipoUsuario: user.tipoUsuario };
    return {
      access_token: this.jwtService.sign(payload),
      user,
    };
  }

  async register(dto: any) {
    const existing = await this.usersService.findByCorreo(dto.correo);
    if (existing) throw new ConflictException('Correo ya registrado');
    const created = await this.usersService.create(dto);
    return created;
  }
}