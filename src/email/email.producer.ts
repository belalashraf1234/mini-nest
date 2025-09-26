import { Injectable } from '@nestjs/common';
import { Queue } from 'bullmq';
import { InjectQueue } from '@nestjs/bullmq';

@Injectable()
export class EmailProducerService {
  constructor(@InjectQueue('email-queue') private readonly emailQueue: Queue) {}

 
  async addSendWelcomeEmailJob(to: string, name: string) {
    await this.emailQueue.add(
      'send-welcome-email', 
      {
        to: to,
        name: name,
      },
      {
        attempts: 3, 
        backoff: {
            type: 'exponential',
            delay: 1000, 
        }
      }
    );
  }
}
