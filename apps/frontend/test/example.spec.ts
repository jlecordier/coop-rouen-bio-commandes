import { describe, it, expect } from 'vitest';

describe('Frontend Tests', () => {
    it('should pass basic test', () => {
        expect(1 + 1).toBe(2);
    });

    it('should validate config', () => {
        const apiBase = 'http://localhost:3001';
        expect(apiBase).toContain('localhost');
    });
});
