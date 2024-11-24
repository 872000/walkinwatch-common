import colors from 'colors';
import { promises as fsPromises } from 'fs';
import path from 'path';

export enum LogLevel {
  LOG = 'LOG',
  WARN = 'WARN',
  ERROR = 'ERROR',
  DEBUG = 'DEBUG',
  SUCCESS = 'SUCCESS',
  INFO = 'INFO',
  VERBOSE = 'VERBOSE',
  SYSTEM = 'SYSTEM',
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
    case LogLevel.INFO:
      return colors.white;
    case LogLevel.VERBOSE:
      return colors.gray;
    case LogLevel.SYSTEM:
      return colors.magenta;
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
    tags: string[] = [],
    isDebug: boolean = false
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
    if (this.isDebug || isDebug) {
      const colorFn = getColorFunction(level);
      const consoleMessage = colorFn(formattedMessage.trim());
      console.log(consoleMessage);
    }
  }

  public async log(message: string, tags: string[] = [], isDebug = false) {
    await this.logMessage(LogLevel.LOG, message, tags, isDebug);
  }

  public async warn(message: string, tags: string[] = [], isDebug = false) {
    await this.logMessage(LogLevel.WARN, message, tags, isDebug);
  }

  public async error(message: string, tags: string[] = [], isDebug = false) {
    await this.logMessage(LogLevel.ERROR, message, tags, isDebug);
  }

  public async debug(message: string, tags: string[] = [], isDebug = false) {
    await this.logMessage(LogLevel.DEBUG, message, tags, isDebug);
  }

  public async success(message: string, tags: string[] = [], isDebug = false) {
    await this.logMessage(LogLevel.SUCCESS, message, tags, isDebug);
  }

  public async info(message: string, tags: string[] = [], isDebug = false) {
    await this.logMessage(LogLevel.INFO, message, tags, isDebug);
  }

  public async verbose(message: string, tags: string[] = [], isDebug = false) {
    await this.logMessage(LogLevel.VERBOSE, message, tags, isDebug);
  }

  public async system(message: string, tags: string[] = [], isDebug = false) {
    await this.logMessage(LogLevel.SYSTEM, message, tags, isDebug);
  }
}
