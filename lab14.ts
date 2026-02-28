class Animal {
  color: string;

  constructor(color: string) {
    this.color = color;
  }

  makeSound() {
    console.log("Some generic animal sound");
  }
}

class Dog extends Animal {
  breed: string;

  constructor(color: string, breed: string) {
    super(color);
    this.breed = breed;
  }

  makeSound() {
    console.log("Woof! Woof! Woof!");
  }
}

let animal1 = new Animal("Lion");
let dog1 = new Dog("black", "Labrador");

animal1.makeSound();
dog1.makeSound();

console.log(dog1.color);
console.log(dog1.breed);


