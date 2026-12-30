export class Product {

  constructor(
    public id: number,
    public name: string,
    public description: string,
    public price: number,
    public image: string,
    public category: string,
    public restaurant: string = '',
    public ingredients: string = '',
    public calories: number = 0,
    public preparationTime: number = 0
  ) {}

}