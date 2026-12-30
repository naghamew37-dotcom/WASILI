export class User {

  constructor(
    public email: string,
    public password: string,
    public fullName: string,
    public birthDate: string,
    public gender: string,
    public image: string = gender === 'Male' ? '/male.svg' : '/female.svg'
  ) {}

}
