import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { User } from '../users/user.entity';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private usersService: UsersService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: process.env.JWT_SECRET || 'jh7-super-secret-key-2024-ftth-oruro',
    });
  }

  async validate(payload: any): Promise<Partial<User>> {
    
    const user = await this.usersService.findOne(payload.sub);

    if (!user) {
      return null;
    }

    
    delete (user as any).password;

    
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,        
      cuadrillaId: user.cuadrillaId,
    };
  }
}
