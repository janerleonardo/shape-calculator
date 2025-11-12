import { Shape } from "./shape.interface";

export class Triangle implements Shape {
  constructor(public readonly base: number, public readonly height: number) {
    if (base < 0 || height < 0) throw new Error("dimensions must be >= 0");
  }

  area(): number {
    return (this.base * this.height) / 2;
  }
}
