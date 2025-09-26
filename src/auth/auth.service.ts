import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UserRepository } from 'src/user/user.repository';
import * as bcrypt from "bcrypt"

import { SignDto } from './dto/sign.dto';
import { EmailProducerService } from 'src/email/email.producer';


@Injectable()
export class AuthService {
    constructor(
        private readonly userRepository:UserRepository,
        private readonly jwtService: JwtService,
        private readonly emailProducerService:EmailProducerService
    ){}

    async validateUser(email:string,password:string):Promise<any>{
        const user = await this.userRepository.findByEmail(email);
        if(user && (await bcrypt.compare(password,user.password))) {
            const { password, ...result } = user;
            return result;
        }
        return null;
    }
    async login(user: any) {
    const payload = { email: user.email, sub: user.id, role: user.role };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }
   async register (dto:SignDto){
       const hashPassword=await bcrypt.hash(dto.password,10);
      const newUser = await this.userRepository.create(
        {
          ...dto,
         password:hashPassword
         
        }
      );
      
      
      await this.emailProducerService.addSendWelcomeEmailJob(newUser.email, newUser.name);

      return newUser;
    }
}
