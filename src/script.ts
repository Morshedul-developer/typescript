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