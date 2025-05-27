import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Cars } from "./Cars";
import { Users } from "./Users";
import { ProjectsEmissions } from "./ProjectsEmissions";
import { Requests } from "./Requests";

@Index("emissions_pkey", ["id"], { unique: true })
@Entity("emissions", { schema: "public" })
export class Emissions {
  @PrimaryGeneratedColumn({ type: "integer", name: "id" })
  id: number;

  @Column("character varying", { name: "name", nullable: true })
  name: string | null;

  @Column("boolean", { name: "status", nullable: true })
  status: boolean | null;

  @Column("timestamp without time zone", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp without time zone", { name: "updated_at", nullable: true })
  updatedAt: Date | null;

  @OneToMany(() => Cars, (cars) => cars.emission)
  cars: Cars[];

  @ManyToOne(() => Users, (users) => users.emissions)
  @JoinColumn([{ name: "user_id", referencedColumnName: "id" }])
  user: Users;

  @OneToMany(
    () => ProjectsEmissions,
    (projectsEmissions) => projectsEmissions.emission
  )
  projectsEmissions: ProjectsEmissions[];

  @OneToMany(() => Requests, (requests) => requests.emission)
  requests: Requests[];
}
