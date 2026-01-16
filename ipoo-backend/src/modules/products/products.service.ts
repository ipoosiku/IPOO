import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from '@src/database/entities';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product) private productRepository: Repository<Product>,
  ) {}

  async getAllProducts(page: number = 1, limit: number = 20) {
    const skip = (page - 1) * limit;
    const [products, total] = await this.productRepository.findAndCount({
      where: { isActive: true },
      skip,
      take: limit,
    });

    return {
      products,
      pagination: {
        total,
        page,
        limit,
        pages: Math.ceil(total / limit),
      },
    };
  }

  async getProductById(id: string) {
    return this.productRepository.findOne({
      where: { id, isActive: true },
    });
  }

  async searchProducts(query: string) {
    return this.productRepository
      .createQueryBuilder('product')
      .where('product.isActive = :isActive', { isActive: true })
      .andWhere('product.name ILIKE :query OR product.description ILIKE :query', {
        query: `%${query}%`,
      })
      .take(20)
      .getMany();
  }

  async getCategories() {
    const products = await this.productRepository
      .createQueryBuilder('product')
      .select('DISTINCT product.category', 'category')
      .where('product.isActive = :isActive', { isActive: true })
      .orderBy('category', 'ASC')
      .getRawMany();

    return products.map((p) => p.category);
  }

  async getProductsByCategory(category: string) {
    return this.productRepository.find({
      where: { category, isActive: true },
    });
  }
}
