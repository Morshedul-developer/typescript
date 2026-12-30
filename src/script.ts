let myString: string = "Hello World";
// myString = 4;
let myNumber: number = 22;
let myBoolean: boolean = true;
let mySymbol: symbol = Symbol();
let myBigInt: bigint = 9007199254740991n;

const addTwo = (a: number, b: number) => {
    return a+b;
}

console.log(addTwo(30,3));

const arr: number[] = [1,2,3,4,5];
const numArr: Array<number> = [1,2,3,4,5];

const myTuple: [string, number] = ["Hello", 22];
const myTuple2: readonly [string, number] = ["Hello", 22];


// Optional parameters, default parameters and rest parameters:

const concatName = (firstName: string, lastName?:string) => {
    if(!lastName) {
        return firstName;
    }
    return firstName + " " + lastName;
}  

console.log(concatName("Nijhum"));
console.log(concatName("Nijhum", "Khandoker"));

const greetings = (firstName: string, greeting = "Hello") => {
    console.log(`${greeting} ${firstName}`);
}

greetings("Nijhum");

// * Rest parameters

const sumAll = (...numbers: number[]) => {
    return numbers.reduce((acc, curr) => acc + curr, 0);
}

console.log(sumAll(1, 2, 3, 4, 5));

const logUserAction = (...args: [name: string, userId: number, isAdmin: boolean]) => {
    const [name, userId, isAdmin] = args;
    console.log(`Name: ${name}, User ID: ${userId}, Is Admin: ${isAdmin}`);
}

logUserAction("John Doe", 123, true);


// Objects, interfaces and types

const user: {name: string, age: number} = {
    name: "John Doe",
    age: 30
};

type User = {
    name: string;
    age: number;
    isAdmin?: boolean;
    action: ()=> void;
}

interface IUser {
    name: string;
    age: number;
    isAdmin?: boolean;
    action: ()=> void;
}

const user2: User = {
    name: "Jane Doe",
    age: 25,
    action: () => {
        console.log("User action performed");
    },
    isAdmin: true
};