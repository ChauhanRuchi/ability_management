import {
  Controller,
  Post,
  Get,
  Put,
  Delete,
  Body,
  Param,
  ParseIntPipe,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { AbilityService } from './ability.service';
import { CreateAbilityDto } from './dto/create-ability.dto';
import { UpdateAbilityDto } from './dto/update-ability.dto';

@Controller('ability')
export class AbilityController {
  constructor(private readonly abilityService: AbilityService) {}

  
  @Post()
  async create(@Body() dto: CreateAbilityDto) {
    return this.abilityService.createAbility(dto);
  }

 
  @Get()
  async findAll() {
    return this.abilityService.findAll();
  }

 
  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.abilityService.findOne(id);
  }

  
  @Put(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateAbilityDto,
  ) {
    return this.abilityService.updateAbility(id, dto);
  }

  
  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  async remove(@Param('id', ParseIntPipe) id: number) {
    return this.abilityService.deleteAbility(id);
  }
}
