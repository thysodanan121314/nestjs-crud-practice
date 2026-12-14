import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import type { JwtPayload } from '../auth/auth.guard.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateProductDto } from './dto/create-product.dto.js';
import { UpdateProductDto } from './dto/update-product.dto.js';

@Injectable()
export class ProductsService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.product.findMany({ orderBy: { id: 'asc' } });
  }

  async findOne(id: number) {
    const product = await this.prisma.product.findUnique({ where: { id } });
    if (!product) throw new NotFoundException('Product not found');
    return product;
  }

  create(ownerId: number, dto: CreateProductDto) {
    return this.prisma.product.create({ data: { ...dto, ownerId } });
  }

  async update(id: number, user: JwtPayload, dto: UpdateProductDto) {
    await this.checkOwner(id, user);
    return this.prisma.product.update({ where: { id }, data: dto });
  }

  async remove(id: number, user: JwtPayload) {
    await this.checkOwner(id, user);
    await this.prisma.product.delete({ where: { id } });
    return { message: 'Product deleted' };
  }

  private async checkOwner(id: number, user: JwtPayload) {
    const product = await this.findOne(id);
    if (product.ownerId !== user.sub && user.role !== 'ADMIN') {
      throw new ForbiddenException('This is not your product');
    }
  }
}