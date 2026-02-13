import { IsString, IsArray, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { CreateAbilityDto } from 'src/ability/dto/create-ability.dto';

export class CreateMasterDto {
  @IsString()
  name: string;

  @IsString()
  image: string;

  @IsString()
  status: string;

  @ValidateNested({ each: true })
  @Type(() => CreateAbilityDto)
  abilities: CreateAbilityDto[];
}
