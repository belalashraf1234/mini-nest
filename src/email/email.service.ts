import { MailerService } from '@nestjs-modules/mailer';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';


@Injectable()
export class EmailService {
  constructor(private readonly mailerService: MailerService) {}

  async sendWelcomeEmail(to: string, name: string): Promise<void> {
    console.log("hello email");
    
    await this.mailerService.sendMail({
      to: to,
      subject: 'Welcome to Our App!',
      template: './welcome', 
      context: {
        name: name,
      },
      html: `<b>Welcome ${name}!</b><p>We are happy to have you on board.</p>`, 
    });
    console.log(`Welcome email sent to: ${to}`);
  }
}