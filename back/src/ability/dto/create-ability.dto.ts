import { IsString, IsNumber, IsNotEmpty, IsInt, Min, IsOptional } from 'class-validator';

export class CreateAbilityDto {
  
  @IsOptional()
master_id:number

  @IsString()
  @IsNotEmpty()
  ability: string;

  @IsString()
  @IsNotEmpty()
  type: string;

  @IsNumber()
  @Min(0)
  damage: number;

  @IsString()
  @IsNotEmpty()
  status: string;
}
