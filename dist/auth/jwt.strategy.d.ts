import { ConfigService } from '@nestjs/config';
declare const JwtStrategy_base: any;
export declare class JwtStrategy extends JwtStrategy_base {
    private readonly configService;
    constructor(configService: ConfigService);
    validate(payload: {
        sub: string;
        username: string;
        roles: string[];
        scopes: string[];
    }): {
        userId: string;
        username: string;
        roles: string[];
        scopes: string[];
    };
}
export {};
