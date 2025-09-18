import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateUserDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  usuario: string;

  @ApiProperty()
  @IsEmail()
  correo: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  nombre: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  apellidoPaterno: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  apellidoMaterno: string;

  @ApiProperty({ enum: ['administrador','cliente','usuario','director'] })
  @IsString()
  @IsNotEmpty()
  tipoUsuario: string;

  @ApiProperty()
  @IsString()
  @MinLength(6)
  contrasena: string;
}