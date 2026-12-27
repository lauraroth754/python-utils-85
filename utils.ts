import * as fs from 'fs';
import * as path from 'path';

interface LoggerConfig {
  filename: string;
  maxSizeBytes: number;
  maxBackups: number;
}

export class RotatingLogger {
  private config: LoggerConfig;

  constructor(config: LoggerConfig) {
    this.config = config;
  }

  private rotate(): void {
    for (let i = this.config.maxBackups - 1; i >= 0; i--) {
      const source = i === 0 ? this.config.filename : `${this.config.filename}.${i}`;
      const dest = `${this.config.filename}.${i + 1}`;
      if (fs.existsSync(source)) fs.renameSync(source, dest);
    }
  }

  public log(message: string): void {
    if (fs.existsSync(this.config.filename)) {
      const stats = fs.statSync(this.config.filename);
      if (stats.size >= this.config.maxSizeBytes) {
        this.rotate();
      }
    }

    const entry = `${new Date().toISOString()} - ${message}\n`;
    fs.appendFileSync(this.config.filename, entry);
  }
}