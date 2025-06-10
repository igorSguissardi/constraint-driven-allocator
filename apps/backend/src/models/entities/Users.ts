import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Displacements } from "./Displacements";
import { Emissions } from "./Emissions";
import { Engines } from "./Engines";
import { Exchanges } from "./Exchanges";
import { Powers } from "./Powers";
import { Projects } from "./Projects";
import { Requests } from "./Requests";
import { RequestAreas } from "./RequestAreas";

@Index("users_email_key", ["email"], { unique: true })
@Index("users_pkey", ["id"], { unique: true })
@Entity("users", { schema: "public" })
export class Users {
  @PrimaryGeneratedColumn({ type: "integer", name: "id" })
  id: number;

  @Column("character varying", { name: "name", nullable: false })
  name: string;

  @Column("character varying", { name: "email", nullable: false, unique: true })
  email: string;

  @Column("character varying", { name: "password", nullable: false })
  password: string;

  @Column("integer", { name: "role", nullable: false })
  role: number;

  @Column("timestamp without time zone", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column({ type: "boolean", default: true })
  active: boolean;

  @OneToMany(() => Displacements, (displacements) => displacements.user)
  displacements: Displacements[];

  @OneToMany(() => Emissions, (emissions) => emissions.user)
  emissions: Emissions[];

  @OneToMany(() => Engines, (engines) => engines.user)
  engines: Engines[];

  @OneToMany(() => Exchanges, (exchanges) => exchanges.user)
  exchanges: Exchanges[];

  @OneToMany(() => Powers, (powers) => powers.user)
  powers: Powers[];

  @OneToMany(() => Projects, (projects) => projects.user)
  projects: Projects[];

  @OneToMany(() => Requests, (requests) => requests.user)
  requests: Requests[];

  @ManyToOne(() => RequestAreas, (requestAreas) => requestAreas.users)
  @JoinColumn([{ name: "request_area", referencedColumnName: "id" }])
  requestArea: RequestAreas;
}
