import {
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Emissions } from "./Emissions";
import { Projects } from "./Projects";

@Index("projects_emissions_pkey", ["id"], { unique: true })
@Entity("projects_emissions", { schema: "public" })
export class ProjectsEmissions {
  @PrimaryGeneratedColumn({ type: "integer", name: "id" })
  id: number;

  @ManyToOne(() => Emissions, (emissions) => emissions.projectsEmissions)
  @JoinColumn([{ name: "emission_id", referencedColumnName: "id" }])
  emission: Emissions;

  @ManyToOne(() => Projects, (projects) => projects.projectsEmissions)
  @JoinColumn([{ name: "project_id", referencedColumnName: "id" }])
  project: Projects;
}
