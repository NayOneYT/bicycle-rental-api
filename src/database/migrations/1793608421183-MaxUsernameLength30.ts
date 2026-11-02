import { MigrationInterface, QueryRunner } from "typeorm"

export class MaxUsernameLength301793608421183 implements MigrationInterface {
  name = "MaxUsernameLength301793608421183"

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE "users"
            ALTER COLUMN "username" TYPE character varying(30)
        `)
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE "users"
            ALTER COLUMN "username" TYPE character varying(50)
        `)
  }
}
