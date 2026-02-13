import {
  Injectable,
  NotFoundException,
  InternalServerErrorException,
} from '@nestjs/common';
import { DataSource } from 'typeorm';
import { runInTransaction } from 'database/transaction.util';
import { CreateAbilityDto } from './dto/create-ability.dto';
import { UpdateAbilityDto } from './dto/update-ability.dto';

@Injectable()
export class AbilityService {
  constructor(private readonly dataSource: DataSource) {}

  async createAbility(dto: CreateAbilityDto) {
    try {
      return await runInTransaction(this.dataSource, async (qr) => {
        const result: any = await qr.query(
          `INSERT INTO ability_management
           (master_id, ability, type, damage, status)
           VALUES (?, ?, ?, ?, ?)`,
          [
            dto.master_id,
            dto.ability,
            dto.type,
            dto.damage,
            dto.status,
          ],
        );

        return {
          message: 'Ability created successfully',
          abilityId: result.insertId,
        };
      });
    } catch (error) {
      console.error('Create Ability Error:', error);
      throw new InternalServerErrorException(
        error.message || 'Failed to create ability',
      );
    }
  }

  async findAll() {
    try {
      return await runInTransaction(this.dataSource, async (qr) => {
        const result = await qr.query(`
          SELECT 
            a.id,
            a.master_id,
            m.name AS master_name,
            a.ability,
            a.type,
            a.damage,
            a.status
          FROM ability_management a
          LEFT JOIN pokemon_master m
          ON a.master_id = m.id
        `);

        return result;
      });
    } catch (error) {
      console.error('FindAll Ability Error:', error);
      throw new InternalServerErrorException(
        error.message || 'Failed to fetch abilities',
      );
    }
  }

  async findOne(id: number) {
    try {
      return await runInTransaction(this.dataSource, async (qr) => {
        const result = await qr.query(
          `SELECT * FROM ability_management WHERE id = ?`,
          [id],
        );

        if (!result.length) {
          throw new NotFoundException('Ability not found');
        }

        return result[0];
      });
    } catch (error) {
      console.error('FindOne Ability Error:', error);

      if (error instanceof NotFoundException) {
        throw error;
      }

      throw new InternalServerErrorException(
        error.message || 'Failed to fetch ability',
      );
    }
  }

  async updateAbility(id: number, dto: UpdateAbilityDto) {
    try {
      return await runInTransaction(this.dataSource, async (qr) => {
        const existing = await qr.query(
          `SELECT id FROM ability_management WHERE id = ?`,
          [id],
        );

        if (!existing.length) {
          throw new NotFoundException('Ability not found');
        }

        await qr.query(
          `UPDATE ability_management
           SET ability = ?, type = ?, damage = ?, status = ?
           WHERE id = ?`,
          [
            dto.ability,
            dto.type,
            dto.damage,
            dto.status,
            id,
          ],
        );

        return { message: 'Ability updated successfully' };
      });
    } catch (error) {
      console.error('Update Ability Error:', error);

      if (error instanceof NotFoundException) {
        throw error;
      }

      throw new InternalServerErrorException(
        error.message || 'Failed to update ability',
      );
    }
  }

  async deleteAbility(id: number) {
    try {
      return await runInTransaction(this.dataSource, async (qr) => {
        const result: any = await qr.query(
          `DELETE FROM ability_management WHERE id = ?`,
          [id],
        );

        if (!result.affectedRows) {
          throw new NotFoundException('Ability not found');
        }

        return { message: 'Ability deleted successfully' };
      });
    } catch (error) {
      console.error('Delete Ability Error:', error);

      if (error instanceof NotFoundException) {
        throw error;
      }

      throw new InternalServerErrorException(
        error.message || 'Failed to delete ability',
      );
    }
  }
}
