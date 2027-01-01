import { Column, Entity, PrimaryColumn } from 'typeorm';

@Entity('shop_notification_recipients')
export class ShopRecipient {
  @PrimaryColumn({ name: 'shop_id', type: 'varchar', length: 64 })
  shopId: string;

  @Column({ name: 'owner_user_id', type: 'varchar', length: 36 })
  ownerUserId: string;

  @Column({ name: 'source_version', type: 'bigint', unsigned: true, default: 0 })
  sourceVersion: string;
}

