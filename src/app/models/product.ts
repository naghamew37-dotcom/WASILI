export class Product {

  constructor(
    public id: number,
    public name: string,
    public description: string,
    public price: number,
    public image: string,
    public ingredients: string,
    public restaurant: string,
    public calories: number,
    public preparationTime: number
  ) {}

}