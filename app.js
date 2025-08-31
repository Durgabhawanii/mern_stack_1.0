const greet = "Hii I am durga and";
const age = 31;
console.log(greet + " my age is " + age);

//array 
const fruits = ["apple", "banana", "orange"];
console.log("My favorite fruits are: " + fruits.join(", "));

//object
const person = {
    name: "Durga Bahadur Shrestha",
    age: 31,
    city: "Bhojpur, Nepal"
};
console.log("person details");
for (let key in person) {
    console.log(key + ": " + person[key]);
}
//stack
const numbers = [1, 2, 3, 4, 5];
numbers.push(6);
console.log("Stack after push: " + numbers);
numbers.pop();
console.log("Stack after pop: " + numbers);
//queue
const queue = [1, 2, 3];
queue.push(4);
console.log("Queue after push: " + queue);
queue.shift();
console.log("Queue after shift: " + queue);

//  function
const greetUser = (name) => {
    return "Hello, " + name + "!";
};
console.log(greetUser("Durga"));