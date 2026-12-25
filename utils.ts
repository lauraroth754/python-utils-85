import * as fs from 'fs';
import * as path from 'path';

interface LoggerConfig {
  filepath: string;
  maxSize: number;
  maxFiles: number;
}

export const createLogger = (config: LoggerConfig) => {
  const rotate = async () => {
    const stats = await fs.promises.stat(config.filepath).catch(() => null);
    if (!stats || stats.size < config.maxSize) return;

    for (let i = config.maxFiles - 1; i >= 0; i--) {
      const oldPath = i === 0 ? config.filepath : `${config.filepath}.${i}`;
      const newPath = `${config.filepath}.${i + 1}`;
      if (fs.existsSync(oldPath)) {
        await fs.promises.rename(oldPath, newPath);
      }
    }
  };

  return {
    log: async (message: string) => {
      await rotate();
      const timestamp = new Date().toISOString();
      const entry = `[${timestamp}] ${message}\n`;
      await fs.promises.appendFile(config.filepath, entry);
    }
  };
};
