import * as fs from 'node:fs';
import * as path from 'node:path';

export interface LoggerConfig {
    logDir: string;
    maxSizeMb: number;
    maxFiles: number;
    level: 'DEBUG' | 'INFO' | 'WARN' | 'ERROR';
}

export class RotatingLogger {
    private logFilePath: string;
    private maxSize: number;
    private maxFiles: number;

    constructor(config: LoggerConfig) {
        if (!fs.existsSync(config.logDir)) {
            fs.mkdirSync(config.logDir, { recursive: true });
        }
        this.logFilePath = path.join(config.logDir, 'app.log');
        this.maxSize = config.maxSizeMb * 1024 * 1024;
        this.maxFiles = config.maxFiles;
    }

    private rotate(): void {
        if (!fs.existsSync(this.logFilePath)) return;
        const stats = fs.statSync(this.logFilePath);
        if (stats.size < this.maxSize) return;

        for (let i = this.maxFiles - 1; i >= 1; i--) {
            const current = `${this.logFilePath}.${i}`;
            const next = `${this.logFilePath}.${i + 1}`;
            if (fs.existsSync(current)) {
                if (i === this.maxFiles - 1) {
                    fs.unlinkSync(current);
                } else {
                    fs.renameSync(current, next);
                }
            }
        }
        fs.renameSync(this.logFilePath, `${this.logFilePath}.1`);
    }

    public log(level: string, message: string): void {
        this.rotate();
        const timestamp = new Date().toISOString();
        const entry = `[${timestamp}] [${level}] ${message}\n`;
        fs.appendFileSync(this.logFilePath, entry, { encoding: 'utf8' });
    }
}