import {
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Cars } from "./Cars";
import { Tests } from "./Tests";

@Index("tests_car_pkey", ["id"], { unique: true })
@Entity("tests_car", { schema: "public" })
export class TestsCar {
  @PrimaryGeneratedColumn({ type: "integer", name: "id" })
  id: number;

  @ManyToOne(() => Cars, (cars) => cars.testsCars)
  @JoinColumn([{ name: "car_id", referencedColumnName: "id" }])
  car: Cars;

  @ManyToOne(() => Tests, (tests) => tests.testsCars)
  @JoinColumn([{ name: "test_id", referencedColumnName: "id" }])
  test: Tests;
}
