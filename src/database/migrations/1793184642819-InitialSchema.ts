import { MigrationInterface, QueryRunner } from "typeorm"

export class InitialSchema1793184642819 implements MigrationInterface {
  name = "InitialSchema1793184642819"

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`CREATE TYPE "public"."users_role_enum" AS ENUM('Admin', 'User')`)
    await queryRunner.query(
      `CREATE TABLE "users" ("id" SERIAL NOT NULL, "username" character varying(50) NOT NULL, "email" character varying NOT NULL, "password_hash" character varying NOT NULL, "role" "public"."users_role_enum" NOT NULL DEFAULT 'User', CONSTRAINT "UQ_fe0bb3f6520ee0469504521e710" UNIQUE ("username"), CONSTRAINT "UQ_97672ac88f789774dd47f7c8be3" UNIQUE ("email"), CONSTRAINT "PK_a3ffb1c0c8416b9fc6f907b7433" PRIMARY KEY ("id"))`
    )
    await queryRunner.query(`CREATE TYPE "public"."bicycles_status_enum" AS ENUM('Available', 'Rented')`)
    await queryRunner.query(
      `CREATE TABLE "bicycles" ("id" SERIAL NOT NULL, "model" character varying NOT NULL, "location" character varying NOT NULL, "status" "public"."bicycles_status_enum" NOT NULL DEFAULT 'Available', "price_per_hour" numeric(4,2) NOT NULL, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "CHK_1bdce1bf026467655e9ddce350" CHECK (price_per_hour > 0), CONSTRAINT "PK_c0ecd961ff05a2bcf3783ffc142" PRIMARY KEY ("id"))`
    )
    await queryRunner.query(`CREATE TYPE "public"."rentals_status_enum" AS ENUM('Active', 'Completed', 'Cancelled')`)
    await queryRunner.query(
      `CREATE TABLE "rentals" ("id" SERIAL NOT NULL, "start_time" TIMESTAMP WITH TIME ZONE NOT NULL, "end_time" TIMESTAMP WITH TIME ZONE NOT NULL, "status" "public"."rentals_status_enum" NOT NULL DEFAULT 'Active', "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "user_id" integer NOT NULL, "bicycle_id" integer NOT NULL, CONSTRAINT "PK_2b10d04c95a8bfe85b506ba52ba" PRIMARY KEY ("id"))`
    )
    await queryRunner.query(
      `CREATE TABLE "reviews" ("id" SERIAL NOT NULL, "rating" integer NOT NULL, "comment" character varying(500) NOT NULL, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "rental_id" integer NOT NULL, CONSTRAINT "REL_6b039c5c9b71b28c1edf98cb9e" UNIQUE ("rental_id"), CONSTRAINT "CHK_b6ab0d791c6a96c0a223122000" CHECK (rating BETWEEN 1 AND 5), CONSTRAINT "PK_231ae565c273ee700b283f15c1d" PRIMARY KEY ("id"))`
    )
    await queryRunner.query(
      `ALTER TABLE "rentals" ADD CONSTRAINT "FK_b13ac8580bd6a011f47a476fbad" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`
    )
    await queryRunner.query(
      `ALTER TABLE "rentals" ADD CONSTRAINT "FK_462621910518a648eccf31847ea" FOREIGN KEY ("bicycle_id") REFERENCES "bicycles"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`
    )
    await queryRunner.query(
      `ALTER TABLE "reviews" ADD CONSTRAINT "FK_6b039c5c9b71b28c1edf98cb9eb" FOREIGN KEY ("rental_id") REFERENCES "rentals"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`
    )
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "reviews" DROP CONSTRAINT "FK_6b039c5c9b71b28c1edf98cb9eb"`)
    await queryRunner.query(`ALTER TABLE "rentals" DROP CONSTRAINT "FK_462621910518a648eccf31847ea"`)
    await queryRunner.query(`ALTER TABLE "rentals" DROP CONSTRAINT "FK_b13ac8580bd6a011f47a476fbad"`)
    await queryRunner.query(`DROP TABLE "reviews"`)
    await queryRunner.query(`DROP TABLE "rentals"`)
    await queryRunner.query(`DROP TYPE "public"."rentals_status_enum"`)
    await queryRunner.query(`DROP TABLE "bicycles"`)
    await queryRunner.query(`DROP TYPE "public"."bicycles_status_enum"`)
    await queryRunner.query(`DROP TABLE "users"`)
    await queryRunner.query(`DROP TYPE "public"."users_role_enum"`)
  }
}
