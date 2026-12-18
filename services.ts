import * as fs from 'fs';
import * as path from 'path';

interface LoggerConfig {
  filePath: string;
  maxSizeMb: number;
}

export const setupRotatingLogger = (config: LoggerConfig) => {
  const logFile = path.resolve(config.filePath);

  const checkRotation = () => {
    if (fs.existsSync(logFile)) {
      const stats = fs.statSync(logFile);
      if (stats.size > config.maxSizeMb * 1024 * 1024) {
        const backup = `${logFile}.${Date.now()}.old`;
        fs.renameSync(logFile, backup);
      }
    }
  };

  return {
    log: (message: string) => {
      checkRotation();
      const timestamp = new Date().toISOString();
      const entry = `[${timestamp}] ${message}\n`;
      fs.appendFileSync(logFile, entry);
    }
  };
};

export const logger = setupRotatingLogger({
  filePath: 'app.log',
  maxSizeMb: 5
});