import { Shape } from "./shape.interface";

export class Circle implements Shape {
  /**
   *
   */
  constructor(public readonly radius: number) {
        if (radius < 0) throw new Error('invalid value');
  }
  area(): number {
    return Math.PI * this.radius * this.radius;
  }


}
