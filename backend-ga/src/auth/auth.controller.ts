import { Body, Controller, HttpCode, Post, Res } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { RegisterDto } from "./dto/register.dto";
import { LoginDto } from "./dto/login.dto";

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('register')
  async register(@Body() dto: RegisterDto) {
    return this.authService.register(dto);
  }

//   @HttpCode(200)
//   @Post('login')
//   async login(@Body() dto: LoginDto, @Res({ passthrough: true }) res: Response) {
//     const user = await this.authService.validateUser(dto.correo, dto.contrasena);
//     const tokens = await this.authService.login(user);

//     // Opción: setear cookie httpOnly (más seguro)
//     res.cookie('jwt', tokens.access_token, {
//       httpOnly: true,
//       sameSite: 'lax',
//       secure: process.env.NODE_ENV === 'production',
//       maxAge: 1000 * 60 * 60, // 1h
//     });

//     return tokens;
//   }
  @HttpCode(200)
  @Post('login')
  async login(@Body() dto: LoginDto) {
    const user = await this.authService.validateUser(dto.correo, dto.contrasena);
    return this.authService.login(user);
  }

  @Post('logout')
  async logout(@Res({ passthrough: true }) res: Response) {
    return { message: 'Logged out' };
  }
}
