import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "clinics" ADD COLUMN "location_id" integer;
  ALTER TABLE "clinics" ADD COLUMN "room_type_id" integer;
  ALTER TABLE "clinics" ADD CONSTRAINT "clinics_location_id_locations_id_fk" FOREIGN KEY ("location_id") REFERENCES "public"."locations"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "clinics" ADD CONSTRAINT "clinics_room_type_id_room_types_id_fk" FOREIGN KEY ("room_type_id") REFERENCES "public"."room_types"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "clinics_location_idx" ON "clinics" USING btree ("location_id");
  CREATE INDEX "clinics_room_type_idx" ON "clinics" USING btree ("room_type_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "clinics" DROP CONSTRAINT "clinics_location_id_locations_id_fk";
  
  ALTER TABLE "clinics" DROP CONSTRAINT "clinics_room_type_id_room_types_id_fk";
  
  DROP INDEX "clinics_location_idx";
  DROP INDEX "clinics_room_type_idx";
  ALTER TABLE "clinics" DROP COLUMN "location_id";
  ALTER TABLE "clinics" DROP COLUMN "room_type_id";`)
}
