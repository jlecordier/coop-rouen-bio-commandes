import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
    getHello(): string {
        return 'Welcome to Coop Rouen Bio Commandes API!';
    }
}
