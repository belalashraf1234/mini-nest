import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';
import { ProductsModule } from './product/product.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { EmailModule } from './email/email.module';
import { BullModule } from '@nestjs/bullmq';
import { RateLimiterGuard, RateLimiterModule } from 'nestjs-rate-limiter';
import { APP_GUARD } from '@nestjs/core';


@Module({
  imports: [ConfigModule.forRoot({
    isGlobal:true
  }),
  RateLimiterModule.register({
      points: 60, 
      duration: 60, 
    }),
  AuthModule, UserModule, ProductsModule, EmailModule,
BullModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => ({
        connection: {
          host: configService.get<string>('REDIS_HOST'),
          port: configService.get<number>('REDIS_PORT'),
        },
      }),
      inject: [ConfigService],
    })],
  controllers: [AppController],
  providers: [AppService,{
      provide: APP_GUARD,
      useClass: RateLimiterGuard,
    }],
})
export class AppModule {}
