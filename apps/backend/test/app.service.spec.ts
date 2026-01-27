import { describe, it, expect } from 'vitest';
import { AppService } from '../src/app.service.js';

describe('AppService', () => {
    it('should return welcome message', () => {
        const appService = new AppService();
        const result = appService.getHello();
        expect(result).toBe('Welcome to Coop Rouen Bio Commandes API!');
    });
});
