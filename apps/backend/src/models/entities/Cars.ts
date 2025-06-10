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
import { TestsCar } from "./TestsCar";

@Index("cars_pkey", ["id"], { unique: true })
@Entity("cars", { schema: "public" })
export class Cars {
  @PrimaryGeneratedColumn({ type: "integer", name: "id" })
  id: number;

  @Column("integer", { name: "phase", nullable: true })
  phase: number | null;

  @Column("character varying", { name: "classification", nullable: true })
  classification: string | null;

  @Column("integer", { name: "qtd", nullable: true })
  qtd: number | null;

  @Column("timestamp without time zone", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @ManyToOne(() => Displacements, (displacements) => displacements.cars)
  @JoinColumn([{ name: "displacement_id", referencedColumnName: "id" }])
  displacement: Displacements;

  @ManyToOne(() => Emissions, (emissions) => emissions.cars)
  @JoinColumn([{ name: "emission_id", referencedColumnName: "id" }])
  emission: Emissions;

  @ManyToOne(() => Engines, (engines) => engines.cars)
  @JoinColumn([{ name: "engine_id", referencedColumnName: "id" }])
  engine: Engines;

  @ManyToOne(() => Exchanges, (exchanges) => exchanges.cars)
  @JoinColumn([{ name: "exchange_id", referencedColumnName: "id" }])
  exchange: Exchanges;

  @ManyToOne(() => Powers, (powers) => powers.cars)
  @JoinColumn([{ name: "power_id", referencedColumnName: "id" }])
  power: Powers;

  @ManyToOne(() => Projects, (projects) => projects.cars)
  @JoinColumn([{ name: "project_id", referencedColumnName: "id" }])
  project: Projects;

  @OneToMany(() => Requests, (requests) => requests.car)
  requests: Requests[];

  @OneToMany(() => TestsCar, (testsCar) => testsCar.car)
  testsCars: TestsCar[];
}
