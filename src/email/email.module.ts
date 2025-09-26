import { Module } from '@nestjs/common';
import { EmailService } from './email.service';
import { MailerModule } from '@nestjs-modules/mailer';
import { BullModule } from '@nestjs/bullmq';

import { ConfigModule, ConfigService } from '@nestjs/config';
import { EmailProducerService } from './email.producer';
import { EmailProcessor } from './email.process';

@Module({
  imports: [ MailerModule.forRootAsync({
    imports:[ConfigModule],
    
    useFactory: async (configService: ConfigService) => ({
        transport: {
          host: configService.get<string>('EMAIL_HOST'),
          port: configService.get<number>('EMAIL_PORT'),
          secure: false, 
          auth: {
            user: configService.get<string>('EMAIL_USER'),
            pass: configService.get<string>('EMAIL_PASS'),
          },
        }, 
        defaults: {
          from: `"No Reply" <${configService.get<string>('EMAIL_FROM')}>`,
        },
  }),
  inject:[ConfigService]
},
  
),
BullModule.registerQueue({
      name: 'email-queue',
    }),
],
  providers: [EmailService,EmailProducerService,EmailProcessor],
  exports: [EmailProducerService],
})
export class EmailModule {}
