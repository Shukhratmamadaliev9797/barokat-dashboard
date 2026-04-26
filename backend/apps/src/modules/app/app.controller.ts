import { Controller, Get, HttpCode } from '@nestjs/common';
import { AppService } from './services/app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('health')
  @HttpCode(200)
  health() {
    return { status: 'ok', service: 'app', timestamp: new Date().toISOString() };
  }

  @Get('ready')
  @HttpCode(200)
  readiness() {
    return { status: 'ready', service: 'app', timestamp: new Date().toISOString() };
  }
}
