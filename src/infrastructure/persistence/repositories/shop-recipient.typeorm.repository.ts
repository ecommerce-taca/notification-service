import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ShopRecipient } from '../../../domain/entities/shop-recipient.entity';
import { ShopRecipientRepositoryPort } from '../../../domain/ports/shop-recipient.repository.port';

@Injectable()
export class ShopRecipientTypeOrmRepository implements ShopRecipientRepositoryPort {
  constructor(@InjectRepository(ShopRecipient) private readonly repo: Repository<ShopRecipient>) {}

  async upsertOwner(shopId: string, userId: string, version: number): Promise<void> {
    await this.repo.query(
      'INSERT INTO shop_notification_recipients (shop_id, owner_user_id, source_version) VALUES (?, ?, ?) ' +
      'ON DUPLICATE KEY UPDATE owner_user_id=IF(VALUES(source_version)>=source_version,VALUES(owner_user_id),owner_user_id), ' +
      'source_version=GREATEST(source_version,VALUES(source_version))',
      [shopId, userId, version],
    );
  }
  async findOwner(shopId: string): Promise<string | null> {
    return (await this.repo.findOne({ where: { shopId } }))?.ownerUserId ?? null;
  }
}

