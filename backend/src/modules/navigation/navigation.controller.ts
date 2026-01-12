import { Controller, Get } from '@nestjs/common';
import { NavigationService } from './navigation.service';

@Controller('navigation')
export class NavigationController {
  constructor(private readonly service: NavigationService) {}

  @Get()
  getAll() {
    return this.service.findAll();
  }
}
