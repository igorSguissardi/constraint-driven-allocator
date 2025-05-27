import {
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Powers } from "./Powers";
import { Projects } from "./Projects";

@Index("projects_powers_pkey", ["id"], { unique: true })
@Entity("projects_powers", { schema: "public" })
export class ProjectsPowers {
  @PrimaryGeneratedColumn({ type: "integer", name: "id" })
  id: number;

  @ManyToOne(() => Powers, (powers) => powers.projectsPowers)
  @JoinColumn([{ name: "power_id", referencedColumnName: "id" }])
  power: Powers;

  @ManyToOne(() => Projects, (projects) => projects.projectsPowers)
  @JoinColumn([{ name: "project_id", referencedColumnName: "id" }])
  project: Projects;
}
