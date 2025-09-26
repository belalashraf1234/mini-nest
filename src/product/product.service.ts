import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Product } from '@prisma/client';
import { ProductRepository } from './product.repository';

@Injectable()
export class ProductsService {
  constructor(private repository: ProductRepository) {}

  async create(createProductDto: CreateProductDto): Promise<Product> {
    return this.repository.create(createProductDto);
  }

  async findAll(): Promise<Product[]> {
    return this.repository.findAll();
  }

  async findOne(id: number): Promise<Product> {
    const product = await this.repository.findOne(id);
    if (!product) {
      throw new NotFoundException(`Product with ID ${id} not found.`);
    }
    return product;
  }

  async update(id: number, updateProductDto: UpdateProductDto): Promise<Product> {
    try {
      await this.findOne(id);
      return await this.repository.update(id, updateProductDto);
    } catch (error) {
      throw new NotFoundException(`Could not update product with ID ${id}.`);
    }
  }

  async remove(id: number): Promise<Product> {
     try {
      await this.findOne(id);
      return await this.repository.remove(id);
    } catch (error) {
      throw new NotFoundException(`Could not delete product with ID ${id}.`);
    }
  }
}

