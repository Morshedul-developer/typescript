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