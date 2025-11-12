import { Shape } from "./shape.interface";

export class Rectangle implements Shape {

  constructor(public readonly width: number, public readonly height: number ) {
    if(width < 0 || height < 0) throw new Error ('Invalid value');
  }
  area(): number {

    return this.width * this.height;
  }

}
