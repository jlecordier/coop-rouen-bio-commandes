import { Injectable, OnModuleInit, OnModuleDestroy, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Database from 'better-sqlite3';
import * as path from 'path';
import * as fs from 'fs';

@Injectable()
export class DatabaseService implements OnModuleInit, OnModuleDestroy {
    private db: Database.Database;
    private readonly logger = new Logger(DatabaseService.name);

    constructor(private configService: ConfigService) {}

    onModuleInit() {
        const dbPath = this.configService.get<string>(
            'DATABASE_PATH',
            path.join(process.cwd(), 'data', 'database.sqlite'),
        );

        // Ensure data directory exists
        const dir = path.dirname(dbPath);
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }

        const verbose =
            this.configService.get('NODE_ENV') === 'development' ?
                (message?: unknown) => this.logger.debug(message)
            :   undefined;

        this.db = new Database(dbPath, { verbose });

        this.initializeSchema();
        this.logger.log(`📦 Database initialized at: ${dbPath}`);
    }

    onModuleDestroy() {
        if (this.db) {
            this.db.close();
        }
    }

    private initializeSchema() {
        // Create initial tables
        this.db.exec(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        email TEXT UNIQUE NOT NULL,
        name TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS orders (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        status TEXT NOT NULL DEFAULT 'pending',
        total_amount REAL NOT NULL DEFAULT 0,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id)
      );
    `);
    }

    getDatabase(): Database.Database {
        return this.db;
    }

    /**
     * Execute a SELECT query and return all results.
     * Note: Use prepared statements and parameterized queries to prevent SQL injection.
     */
    query<T = unknown>(sql: string, params: unknown[] = []): T[] {
        return this.db.prepare(sql).all(...params) as T[];
    }

    /**
     * Execute an INSERT, UPDATE, or DELETE query.
     * Note: Use prepared statements and parameterized queries to prevent SQL injection.
     */
    run(sql: string, params: unknown[] = []): Database.RunResult {
        return this.db.prepare(sql).run(...params);
    }

    /**
     * Execute a SELECT query and return the first result.
     * Note: Use prepared statements and parameterized queries to prevent SQL injection.
     */
    get<T = unknown>(sql: string, params: unknown[] = []): T | undefined {
        return this.db.prepare(sql).get(...params) as T | undefined;
    }
}
