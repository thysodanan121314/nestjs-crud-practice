import { Body, Controller, Get, HttpCode, Post, Req, UseGuards } from '@nestjs/common';
import { CreateUserDto } from '../users/dto/crate-user.dto.js';
import { UsersService } from '../users/users.service.js';
import { AuthGuard } from './auth.guard.js';
import type { JwtPayload } from './auth.guard.js';
import { AuthService } from './auth.service.js';
import { LoginDto } from './dto/login.dto.js';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly usersService: UsersService,
  ) {}

  @Post('register')
  register(@Body() dto: CreateUserDto) {
    return this.usersService.create(dto); // hash password រួចជាស្រេច
  }

  @Post('login')
  @HttpCode(200)
  login(@Body() dto: LoginDto) {
    return this.authService.login(dto);
  }

  @Get('me')
  @UseGuards(AuthGuard)
  me(@Req() req: { user: JwtPayload }) {
    return this.usersService.findOne(req.user.sub);
  }
}