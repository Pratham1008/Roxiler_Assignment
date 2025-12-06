import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../models/user.entity';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
    constructor(
        @InjectRepository(User)
        private userRepository: Repository<User>,
    ) {
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            ignoreExpiration: false,
            secretOrKey: "[V2rI'Um(=Jxd?jq6`T<0DNGB,=S[)ClU2}e0`ck|%2IpLZ6J`R?]s(`b'xnirw",
        });
    }

    async validate(payload: any) {
        const user = await this.userRepository.findOne({
            where: { id: payload.id },
            select: ['id', 'name', 'email', 'role', 'storeId', 'address'],
        });

        if (!user) {
            throw new UnauthorizedException('Invalid token');
        }

        return user;
    }
}
