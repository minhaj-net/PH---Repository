class PLayer {
  constructor(name, age) {
    // console.log("calling the constructor method", name);
    this.name = name;
    this.location = "Bangladesh";
    this.age = age;
  }
  goal() {
    console.log("This is the frist reviewer code");
  }
  getTeamName() {
    return "Borsha valo meye";
  }
}
const player1 = new PLayer("Minhaj islam", 33);
const player2 = new PLayer("Mokbul ", 11);
// player1.goal();
// player1.getTeamName();
// console.log(player1);
// console.log(player2);

class Animal {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
  eat() {
    console.log(`${this.name} is eating`);
  }
}
class Dog extends Animal {
  constructor(name, color, age) {
    super(name, age);
    this.color = color;
  }

  bank() {
    console.log(`${this.name} is Banking`);
  }
}

class Cat extends Animal {
  constructor(name, features, age) {
    super(name, age);
    this.features = features;
  }
  // eat() {
  //   console.log(`${this.name} is eating`);
  // }
  sleep() {
    console.log(`${this.name} is sleeping`);
  }
}
const cat1 = new Cat("jonglee", "helping hand", 3);
cat1.sleep();
cat1.eat();
console.log(cat1);
const dog1 = new Dog("Kutta", "white", 1);
dog1.eat();
dog1.bank();
console.log(dog1);
