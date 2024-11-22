import { promises as fsPromises } from 'fs';
import colors from 'colors';
import path from 'path';

export enum LogLevel {
  LOG = 'LOG',
  WARN = 'WARN',
  ERROR = 'ERROR',
  DEBUG = 'DEBUG',
  SUCCESS = 'SUCCESS',
}

function getColorFunction(level: LogLevel): (text: string) => string {
  switch (level) {
    case LogLevel.LOG:
      return colors.gray;
    case LogLevel.WARN:
      return colors.yellow;
    case LogLevel.ERROR:
      return colors.red;
    case LogLevel.DEBUG:
      return colors.cyan;
    case LogLevel.SUCCESS:
      return colors.green;
    default:
      return colors.white;
  }
}

export default class Logger {
  private logFilePath: string;
  private tags: string[];
  private isDebug: boolean;

  constructor(logFilePath: string, tags: string[] = [], isDebug = false) {
    this.logFilePath = logFilePath;
    this.tags = tags;
    this.isDebug = isDebug;
  }

  private async logMessage(
    level: LogLevel,
    message: string,
    tags: string[] = []
  ) {
    const timestamp = new Date().toISOString();
    const allTags = [level, ...this.tags, ...tags];
    const tagString = allTags.length > 0 ? `[${allTags.join('][')}] ` : '';
    const formattedMessage = `[${timestamp}] ${tagString}${message}\n`;

    // Write to file
    try {
      const dir = path.dirname(this.logFilePath);
      await fsPromises.mkdir(dir, { recursive: true });
      await fsPromises.appendFile(this.logFilePath, formattedMessage);
    } catch (err) {
      console.error(`Error writing to log file: ${err}`);
    }

    // If isDebug is true, log to console
    if (this.isDebug) {
      const colorFn = getColorFunction(level);
      const consoleMessage = colorFn(formattedMessage.trim());
      console.log(consoleMessage);
    }
  }

  public async log(message: string, tags: string[] = []) {
    await this.logMessage(LogLevel.LOG, message, tags);
  }

  public async warn(message: string, tags: string[] = []) {
    await this.logMessage(LogLevel.WARN, message, tags);
  }

  public async error(message: string, tags: string[] = []) {
    await this.logMessage(LogLevel.ERROR, message, tags);
  }

  public async debug(message: string, tags: string[] = []) {
    await this.logMessage(LogLevel.DEBUG, message, tags);
  }

  public async success(message: string, tags: string[] = []) {
    await this.logMessage(LogLevel.SUCCESS, message, tags);
  }
}
