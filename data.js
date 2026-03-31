/* primitive*/
// number
// int
// Float
// double
// bigInt
// String
// boolean
// symbol

/* non-primitive*/
/*
array
object

*/

// let score= 100; // int
// let value = 10.5 // float
// let isFalse = false;

const id = Symbol("123");
const otherId = Symbol("123");
console.log(id);
console.log(otherId);
console.log(id === otherId);

const BigNumber = 5546799999n;
console.log(typeof BigNumber);

// array

const hero = ["gautam", "gautam1", "ironman"];
console.log(hero);

let Myobj = {
  userName: "anuraj",
  userPassword: 1546848,
  userAccount: 12598998797,
};

console.log(Myobj);
const myfunction = function () {
  console.log("hello");
};
console.log(typeof myfunction);

// return type

console.log(typeof null); // object

console.log(typeof Object); //
