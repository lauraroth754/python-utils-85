import * as fs from 'fs';
import * as path from 'path';

export interface LoggerOptions {
    logDir: string;
    maxFileSize: number;
    maxFiles: number;
}

export function setupLogger(options: LoggerOptions): (message: string) => void {
    if (!fs.existsSync(options.logDir)) {
        fs.mkdirSync(options.logDir, { recursive: true });
    }

    const logFile = path.join(options.logDir, 'app.log');

    return (message: string): void => {
        const timestamp = new Date().toISOString();
        const logEntry = `[${timestamp}] ${message}\n`;

        if (fs.existsSync(logFile)) {
            const stats = fs.statSync(logFile);
            if (stats.size >= options.maxFileSize) {
                for (let i = options.maxFiles - 1; i >= 1; i--) {
                    const current = path.join(options.logDir, `app.${i}.log`);
                    const next = path.join(options.logDir, `app.${i + 1}.log`);
                    if (fs.existsSync(current)) {
                        if (i === options.maxFiles - 1) {
                            fs.unlinkSync(current);
                        } else {
                            fs.renameSync(current, next);
                        }
                    }
                }
                fs.renameSync(logFile, path.join(options.logDir, 'app.1.log'));
            }
        }

        fs.appendFileSync(logFile, logEntry, 'utf8');
    };
}