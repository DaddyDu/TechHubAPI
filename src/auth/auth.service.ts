import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service';
import { jwtConstants } from './constants';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService
  ) {}

  async validateUser(email: string, password: string) {
    const user = await this.prisma.user.findUnique({ where: { email } });
    const convertedPassword = bcrypt.hashSync("yourPassword", jwtConstants.saltRounds);
    console.log('passowr',convertedPassword)
    if (!user) return null;
    if (user.password == null) return null;
   
    const passwordMatches = await bcrypt.compare(password, user.password);
    if (!passwordMatches) return null;
    // remove password before returning
    // @ts-ignore
    const { password: _, ...safe } = user;
    return safe;
  }


  async login(payload: { email: string; password: string }) {
    console.log('Login attempt:', payload);
    const user = await this.validateUser(payload.email, payload.password);
    if (!user) throw new UnauthorizedException('Invalid credentials');
     const token = this.jwtService.sign(
      { sub: (user as any).id, email: (user as any).email } // secret/expiresIn provided by JwtModule config
    );
    return { access_token: token };
  }
}