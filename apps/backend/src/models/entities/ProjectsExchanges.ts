import {
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Exchanges } from "./Exchanges";
import { Projects } from "./Projects";

@Index("projects_exchanges_pkey", ["id"], { unique: true })
@Entity("projects_exchanges", { schema: "public" })
export class ProjectsExchanges {
  @PrimaryGeneratedColumn({ type: "integer", name: "id" })
  id: number;

  @ManyToOne(() => Exchanges, (exchanges) => exchanges.projectsExchanges)
  @JoinColumn([{ name: "exchange_id", referencedColumnName: "id" }])
  exchange: Exchanges;

  @ManyToOne(() => Projects, (projects) => projects.projectsExchanges)
  @JoinColumn([{ name: "project_id", referencedColumnName: "id" }])
  project: Projects;
}
