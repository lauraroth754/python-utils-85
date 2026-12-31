import * as fs from 'fs';
import * as path from 'path';

interface LoggerConfig {
  logDir: string;
  filename: string;
  maxSizeBytes: number;
}

export const setupLogger = (config: LoggerConfig) => {
  if (!fs.existsSync(config.logDir)) {
    fs.mkdirSync(config.logDir, { recursive: true });
  }

  const logPath = path.join(config.logDir, config.filename);

  return (message: string) => {
    const entry = `[${new Date().toISOString()}] ${message}\n`;
    
    if (fs.existsSync(logPath) && fs.statSync(logPath).size > config.maxSizeBytes) {
      const archive = `${logPath}.${Date.now()}.bak`;
      fs.renameSync(logPath, archive);
    }

    fs.appendFileSync(logPath, entry);
  };
};

export const logger = setupLogger({
  logDir: './logs',
  filename: 'app.log',
  maxSizeBytes: 1024 * 1024
});