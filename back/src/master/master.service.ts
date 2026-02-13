import {
  Injectable,
  NotFoundException,
  BadRequestException,
  InternalServerErrorException,
} from '@nestjs/common';
import { DataSource } from 'typeorm';
import { runInTransaction } from 'database/transaction.util';
import { CreateMasterDto } from './dto/create-master.dto';
import { UpdateMasterDto } from './dto/update-master.dto';

@Injectable()
export class MasterService {
  constructor(private readonly dataSource: DataSource) {}

  async create(dto: CreateMasterDto) {
    try {
      return await runInTransaction(this.dataSource, async (qr) => {

        const existing = await qr.query(
          `SELECT id FROM pokemon_master WHERE LOWER(name) = LOWER(?)`,
          [dto.name.trim()],
        );
    console.log("existing",existing)
        if (existing.length) {
          throw new BadRequestException('Pokemon name already exists');
        }

        const result: any = await qr.query(
          `INSERT INTO pokemon_master (name, image, status)
           VALUES (?, ?, ?)`,
          [dto.name.trim(), dto.image, dto.status],
        );

        const masterId = result.insertId;

        if (dto.abilities?.length) {
          for (const ability of dto.abilities) {
            await qr.query(
              `INSERT INTO ability_management
               (master_id, ability, type, damage, status)
               VALUES (?, ?, ?, ?, ?)`,
              [
                masterId,
                ability.ability,
                ability.type,
                ability.damage,
                ability.status,
              ],
            );
          }
        }

        return {
          message: 'Pokemon created successfully',
          masterId,
        };
      });
    } catch (error) {
      console.error('Create Error:', error);

      if (error instanceof BadRequestException) {
        throw error;
      }

      throw new InternalServerErrorException(
        error.message || 'Failed to create pokemon',
      );
    }
  }

  async findAll() {
    try {
      return await runInTransaction(this.dataSource, async (qr) => {
        const result = await qr.query(`
          SELECT 
            m.id AS master_id,
            m.name,
            m.image,
            m.status AS master_status,
            a.id AS ability_id,
            a.ability,
            a.type,
            a.damage,
            a.status AS ability_status
          FROM pokemon_master m
          LEFT JOIN ability_management a
          ON m.id = a.master_id
        `);

        return result;
      });
    } catch (error) {
      console.error('FindAll Error:', error);

      throw new InternalServerErrorException(
        error.message || 'Failed to fetch pokemon list',
      );
    }
  }

  async findOne(name: string) {
    try {
      return await runInTransaction(this.dataSource, async (qr) => {
        const result = await qr.query(
          `
          SELECT 
            m.id AS master_id,
            m.name,
            m.image,
            m.status AS master_status,
            a.id AS ability_id,
            a.ability,
            a.type,
            a.damage,
            a.status AS ability_status
          FROM pokemon_master m
          LEFT JOIN ability_management a
          ON m.id = a.master_id
          WHERE LOWER(m.name) = LOWER(?)
          `,
          [name.trim()],
        );

        if (!result.length) {
          throw new NotFoundException('Pokemon not found');
        }

        return result;
      });
    } catch (error) {
      console.error('FindOne Error:', error);

      if (error instanceof NotFoundException) {
        throw error;
      }

      throw new InternalServerErrorException(
        error.message || 'Failed to fetch pokemon',
      );
    }
  }

  async update(id: number, dto: UpdateMasterDto) {
    try {
      return await runInTransaction(this.dataSource, async (qr) => {

        const existing = await qr.query(
          `SELECT id FROM pokemon_master WHERE id = ?`,
          [id],
        );

        if (!existing.length) {
          throw new NotFoundException('Pokemon not found');
        }

        await qr.query(
          `UPDATE pokemon_master
           SET name = ?, status = ?
           WHERE id = ?`,
          [dto.name, dto.status, id],
        );

        await qr.query(
          `DELETE FROM ability_management WHERE master_id = ?`,
          [id],
        );

        if (dto.abilities?.length) {
          for (const ability of dto.abilities) {
            await qr.query(
              `INSERT INTO ability_management
               (master_id, ability, type, damage, status)
               VALUES (?, ?, ?, ?, ?)`,
              [
                id,
                ability.ability,
                ability.type,
                ability.damage,
                ability.status,
              ],
            );
          }
        }

        return { message: 'Pokemon updated successfully' };
      });
    } catch (error) {
      console.error('Update Error:', error);

      if (error instanceof NotFoundException) {
        throw error;
      }

      throw new InternalServerErrorException(
        error.message || 'Failed to update pokemon',
      );
    }
  }

  async remove(id: number) {
    try {
      return await runInTransaction(this.dataSource, async (qr) => {

        const result: any = await qr.query(
          `DELETE FROM pokemon_master WHERE id = ?`,
          [id],
        );

        if (!result.affectedRows) {
          throw new NotFoundException('Pokemon not found');
        }

        return { message: 'Pokemon deleted successfully' };
      });
    } catch (error) {
      console.error('Delete Error:', error);

      if (error instanceof NotFoundException) {
        throw error;
      }

      throw new InternalServerErrorException(
        error.message || 'Failed to delete pokemon',
      );
    }
  }
}
