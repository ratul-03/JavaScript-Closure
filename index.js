let num1 = 12;
let num2 = 12;

var sum = function () {
  return num1 + num2;
};

console.log(sum());
console.dir(sum);

let myFunc = sum();
console.dir(myFunc);

function bankAccount(initial) {
  let balance = initial;
  return function () {
    return balance;
  };
}

let account = bankAccount(100000);
console.log(account());
console.dir(account);

function stopWatch() {
  var startTime = Date.now();

  function getDuration() {
    console.log(Date.now() - startTime);
  }

  return getDuration;
}

var timer = stopWatch();

for (var i = 0; i < 10000000; i++) {
  var a = Math.random() * 1000;
}

timer();
console.dir(timer);

var a = 20;
function async() {

  setTimeout(() => {
    console.log(a);
  }, 2000);
}

async()

console.dir(async);

a = 30;

function makeCounter() {
  let count = 0;
  return function () {
    return count++;
  };
}

const counter1 = makeCounter();
const counter2 = makeCounter();

console.log(counter1());
console.log(counter1());
console.log(counter2());

function apiFunction(url) {
  fetch(url).then(res => {
    res.json();
    console.log(res);
  });
}

apiFunction('https://jsonplaceholder.typicode.com/todos/1');

