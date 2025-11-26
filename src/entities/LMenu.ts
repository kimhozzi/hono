import { Column, Entity, Index, PrimaryGeneratedColumn } from "typeorm";

@Index("l_menu_pkey", ["id"], { unique: true })
@Entity("l_menu", { schema: "public" })
export class LMenu {
  @PrimaryGeneratedColumn({ type: "integer", name: "id" })
  id: number;

  @Column("character varying", { name: "name", nullable: true, length: 150 })
  name: string | null;

  @Column("integer", { name: "price", nullable: true })
  price: number | null;
}
