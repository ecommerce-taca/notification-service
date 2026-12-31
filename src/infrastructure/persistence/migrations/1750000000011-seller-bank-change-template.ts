import { MigrationInterface, QueryRunner } from 'typeorm';

export class SellerBankChangeTemplate1750000000011 implements MigrationInterface {
  name = 'SellerBankChangeTemplate1750000000011';

  async up(runner: QueryRunner): Promise<void> {
    await runner.query(`
      INSERT INTO templates (_id, \`key\`, version, locale, subject, body, status)
      VALUES ('tpl-seller-bank-change-v1', 'seller-bank-change-v1', 1, 'vi-VN',
        'Cập nhật tài khoản ngân hàng người bán',
        'Yêu cầu đổi tài khoản ngân hàng của bạn có trạng thái {{status}}. Nếu bạn không thực hiện yêu cầu này, hãy liên hệ hỗ trợ ngay.',
        'PUBLISHED')
      ON DUPLICATE KEY UPDATE \`key\` = \`key\`
    `);
  }

  async down(runner: QueryRunner): Promise<void> {
    await runner.query(`DELETE FROM templates WHERE \`key\` = 'seller-bank-change-v1' AND version = 1 AND locale = 'vi-VN'`);
  }
}
