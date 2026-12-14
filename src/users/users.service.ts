import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import bcrypt from 'bcryptjs';
import { Prisma } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateUserDto } from './dto/crate-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';

const omit = { password: true }; // កុំបញ្ជូន password ត្រឡប់

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.user.findMany({ omit, orderBy: { id: 'asc' } });
  }

  async findOne(id: number) {
    const user = await this.prisma.user.findUnique({ where: { id }, omit });
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  async create(dto: CreateUserDto) {
    const password = await bcrypt.hash(dto.password, 10);
    try {
      return await this.prisma.user.create({ data: { ...dto, password }, omit });
    } catch (e) {
      this.handleError(e);
    }
  }

  async update(id: number, dto: UpdateUserDto) {
    const data: UpdateUserDto = Object.fromEntries(
      Object.entries(dto).filter(([, v]) => v != null),
    );
    if (data.password) data.password = await bcrypt.hash(data.password, 10);
    try {
      return await this.prisma.user.update({ where: { id }, data, omit });
    } catch (e) {
      this.handleError(e);
    }
  }

  async remove(id: number) {
    try {
      await this.prisma.user.delete({ where: { id } });
      return { message: 'User deleted' };
    } catch (e) {
      this.handleError(e);
    }
  }

  private handleError(e: unknown): never {
    if (e instanceof Prisma.PrismaClientKnownRequestError) {
      if (e.code === 'P2002') throw new ConflictException('Email already exists');
      if (e.code === 'P2025') throw new NotFoundException('User not found');
    }
    throw e;
  }
}