import { MigrationInterface, QueryRunner } from 'typeorm';

export class ForecastNotifications1750000000012 implements MigrationInterface {
  name = 'ForecastNotifications1750000000012';
  async up(runner: QueryRunner): Promise<void> {
    await runner.query(`CREATE TABLE shop_notification_recipients (
      shop_id VARCHAR(64) PRIMARY KEY, owner_user_id VARCHAR(36) NOT NULL,
      source_version BIGINT UNSIGNED NOT NULL DEFAULT 0
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`);
    await runner.query(`INSERT INTO templates (_id, \`key\`, version, locale, subject, body, status)
      VALUES ('tpl-inventory-forecast-v1','inventory-forecast-v1',1,'vi-VN',
        'Cảnh báo dự báo kho {{sku_id}}','{{reason_text}}', 'PUBLISHED')
      ON DUPLICATE KEY UPDATE \`key\`=\`key\``);
  }
  async down(runner: QueryRunner): Promise<void> {
    await runner.query("DELETE FROM templates WHERE \`key\`='inventory-forecast-v1' AND version=1 AND locale='vi-VN'");
    await runner.query('DROP TABLE shop_notification_recipients');
  }
}

