import * as fs from 'fs';
import * as path from 'path';

export interface LoggerConfig {
    logDir: string;
    maxSizeMB: number;
    maxFiles: number;
}

export class Logger {
    private logFilePath: string;
    private maxSize: number;
    private maxFiles: number;

    constructor(config: LoggerConfig) {
        this.logFilePath = path.join(config.logDir, 'app.log');
        this.maxSize = config.maxSizeMB * 1024 * 1024;
        this.maxFiles = config.maxFiles;
        if (!fs.existsSync(config.logDir)) {
            fs.mkdirSync(config.logDir, { recursive: true });
        }
    }

    public info(message: string): void {
        this.write('INFO', message);
    }

    public error(message: string): void {
        this.write('ERROR', message);
    }

    private write(level: string, message: string): void {
        const timestamp = new Date().toISOString();
        const logEntry = `[${timestamp}] [${level}] ${message}\n`;
        this.rotateIfNeeded(Buffer.byteLength(logEntry, 'utf8'));
        fs.appendFileSync(this.logFilePath, logEntry, 'utf8');
    }

    private rotateIfNeeded(incomingBytes: number): void {
        if (!fs.existsSync(this.logFilePath)) return;
        const stats = fs.statSync(this.logFilePath);
        if (stats.size + incomingBytes <= this.maxSize) return;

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
}