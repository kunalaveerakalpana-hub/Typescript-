
type Operation = (a: number, b: number) => number;
const add: Operation = (a, b) => a + b;
const multiply: Operation = (a, b) => a * b;
console.log("Task 2 - Add:", add(5, 3));        
console.log("Task 2 - Multiply:", multiply(5, 3)); 
