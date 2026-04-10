import { MigrationInterface, QueryRunner } from 'typeorm';

export class MigrateFotoURLToFotosArray1680000000000 implements MigrationInterface {
  name = 'MigrateFotoURLToFotosArray1680000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    
    await queryRunner.query(`ALTER TABLE "instalaciones" ADD COLUMN "fotos" text[]`);

    
    await queryRunner.query(`
      UPDATE "instalaciones"
      SET "fotos" = ARRAY["fotoURL"]
      WHERE "fotoURL" IS NOT NULL
    `);

    
    await queryRunner.query(`ALTER TABLE "instalaciones" DROP COLUMN "fotoURL"`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    
    await queryRunner.query(`ALTER TABLE "instalaciones" ADD COLUMN "fotoURL" text`);

    
    await queryRunner.query(`
      UPDATE "instalaciones"
      SET "fotoURL" = "fotos"[1]
      WHERE "fotos" IS NOT NULL AND array_length("fotos", 1) > 0
    `);

    
    await queryRunner.query(`ALTER TABLE "instalaciones" DROP COLUMN "fotos"`);
  }
}
