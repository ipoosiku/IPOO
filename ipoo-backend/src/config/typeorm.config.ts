import { Injectable } from '@nestjs/common';
import { TypeOrmModuleOptions, TypeOrmOptionsFactory } from '@nestjs/typeorm';
import { ConfigService } from '@nestjs/config';
import * as entities from '@src/database/entities';

@Injectable()
export class TypeOrmConfigService implements TypeOrmOptionsFactory {
  constructor(private configService: ConfigService) {}

  createTypeOrmOptions(): TypeOrmModuleOptions {
    return {
      type: 'postgres',
      host: this.configService.get<string>('DATABASE_HOST') || 'localhost',
      port: this.configService.get<number>('DATABASE_PORT') || 5432,
      username: this.configService.get<string>('DATABASE_USER') || 'postgres',
      password: this.configService.get<string>('DATABASE_PASSWORD') || 'postgres',
      database: this.configService.get<string>('DATABASE_NAME') || 'ipoo_db',
      entities: [
        entities.User,
        entities.Product,
        entities.Order,
        entities.OrderItem,
        entities.CartItem,
        entities.LoyaltyPoints,
        entities.Notification,
      ],
      synchronize: true, // Set to false in production
      logging: true,
      dropSchema: false,
    };
  }
}
