// A loop that prints numbers from 1 to 50 and prints "even" for even numbers

for(let i=1; i<51; i++){
    if(i%2 === 0){
        console.log("even");
    }else{
        console.log(i);
    }
}

// An array of numbers and a function that returns only even numbers using filter

const numbers = [1,2,3,4,5,6,7,8,9,10];

const getEvenNumbers = (arr) => {
    return arr.filter(num => num % 2 === 0);
}

console.log(getEvenNumbers(numbers));

// An object student with name, age, and skills (array)

const student = {
    name: "Rahul Ray",
    age: 24,
    skills: ["HTML", "CSS", "JavaScript", "React"],
};

// Add a new skill to the object

student.skills.push("Node.js");
console.log(student);

// Use a loop to print all keys and values of the object

for(const key in student){
    console.log(`${key}: ${student[key]}`);
}