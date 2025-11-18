TypeScript is a syntactic superset of JavaScript which adds static typing.

This basically means that TypeScript adds syntax on top of JavaScript, allowing developers to add types.

## Why TypeScript
- JavaScript is a loosely typed language.

- It can be difficult to understand what types of data are being passed around in JavaScript.

- In JavaScript, function parameters and variables don't have any information!

- So developers need to look at documentation, or guess based on the implementation.

- TypeScript allows specifying the types of data being passed around within the code, and has the ability to report errors when the types don't match.

- For example, TypeScript will report an error when passing a string into a function that expects a number.

## Types:

1. Number
2. String
3. Boolean
4. Null
5. Undefined
6. Void
7. Object
8. Array
9. Tuples
10. Any
11. Never
12. unknown

> JavaScript does not have a special runtime value for `integers`, so there’s no equivalent to `int` or `float` - everything is simply `number`

## Syntax

```ts
let variableName: Type = value;
```

## Variables

```ts
let greet: string = "Eren Yaegar";

let userId: number = 1234.23;

let isLoggedIn: boolean = true;
```

If you **initialize** and **declare** at the same time, you don’t need to add the type annotation (`: number`)

TypeScript **infers** the type automatically

```ts
let userId = 1234.23;
```

Here TypeScript sees 1234.23 and knows it is a number, so no need to write `: number`.

```ts
let isLoggedIn = true;
```

TypeScript automatically knows `isLoggedIn` is a `boolean`.

Same rule applies for `string`

### Where you should use

```ts
let userName: string;

const getUserName = () => {
  return "Eren";
};

userName = getUserName();
```

TypeScript does not know what type `userName` will be later, so you must specify it and `getUserName()` returns a string, so this matches the type.

> If you **declared & initialized** at the same time then **type annotation is optional**.

### `any`

TypeScript also has a special type, `any`, that you can use whenever you don’t want a particular value to cause typechecking errors.

### `noImplicitAny`

When you don’t specify a type, and TypeScript can’t infer it from context, the compiler will typically default to `any`.

You usually want to avoid this, though, because any isn’t type-checked. Use the compiler flag `noImplicitAny` to flag any implicit `any` as an error.

## Function

```ts
const getSquare = (num: number) => {
  return num * num;
};

getSquare(5);

const getUpper = (str: string) => {
  return str.toUpperCase();
};

getUpper("mikasa");
```

```ts
const signUpUser = (name: string, email: string, isTitan: boolean) => {
  console.log(name, email, isTitan);
};

signUpUser("Eren", "eren@gmail.com");
// ❌ Error: Expected 3 arguments, but got 2.
```

If function expects three parameters.

Then calling it with only two arguments will cause an error in TypeScript.

### Why the error?

- TypeScript checks the function signature.
- You declared that `isTitan` must be provided, so TS forces you to pass it.

### How to fix it?

- Pass all 3 arguments

```ts
signUpUser("Eren", "eren@gmail.com", true);
```

- Give a default value

```ts
const signUpUser = (name: string, email: string, isTitan: boolean = false) => {
  console.log(name, email, isTitan);
};
```

### Return Type Inference
```ts
const getSquare = (num: number) => {
    return "string";
}

const ans = getSquare(5);
```
TypeScript will not give any error, because:

- Parameter `num` must be a number → passed 5 → valid
- Function returns `string` → the return type becomes `string`

*If you actually want the return value to be a number:*

Then tell TypeScript explicitly:
```ts
const getSquare = (num: number): number => {
    return num * num;
}

const ans = getSquare(5);
```
### Examples
1. 
```ts
const heros = ["Spiderman", "Ironman", "Captain America"];

heros.map((hero): string => {
  return `Name of the hero: ${hero}`;
});
```

2. 
```ts
const consoleError = (errMsg: string): void => {
    console.log(errMsg);
}
```
void means this function does not return anything.

3.
```ts

const handleError = (errMsg: string): never => {
    throw new Error(errMsg);
}
```

This function will never return a value because it never finishes normally.

## Type Alias
Type Aliases allow defining types with a custom name (an Alias).

```ts
// Create a type alias
// Every User must have name, email, and isActive.
type User = {
  name: string;
  email: string;
  isActive: boolean;
};

// Create a function expecting a User
// takes a User type object
// returns a User type object
const createUser = (user: User): User => {
  return user;
};

// Pass a valid User object
createUser({ name: "Eren", email: "eren@gmail.com", isActive: true });

```

## Read Only and Optional 
```ts
type User = {
    readonly _id: number;
    name: string;
    email: string;
    age?: number;
}

const myUser: User = {
    _id: 123,
    name: "Eren",
    email: "eren@gmail.com"
}
```


- `readonly` means you cannot change this value later.
```ts
myUser._id = 200; // ❌ Error — cannot change readonly
myUser.name = "Levi";   // ✅ allowed
myUser.email = "levi@gmail.com"; // ✅ allowed

```
- `?:` means optional → the object may or may not have age.


## Type Intersections
```ts
type userPersonalDetails = {
  name: string;
  age: number;
};

type userEducationalDetails = {
  collegeName: string;
  graduationYear: number;
};

type userDetails = userPersonalDetails & userEducationalDetails;

const user: userDetails = {
  name: "Levi",
  age: 28,
  collegeName: "abc",
  graduationYear: 2025,
};
```
`userDetails` must contain all the properties from BOTH types.


## Arrays
```ts
const superHeroes: string[] = [];
const superHeroesPower: Array<number> = [];

type User = {
    name: string;
    age: number;
}
const userDetails: User[] = [];

superHeroes.push("Spiderman");
superHeroesPower.push(10);
userDetails.push({name: "Levi", age:28});
```

## Union Types
Union type ( | ) means the variable can hold multiple types.
```ts
let userId: number | string = 33;

userId = 88;
userId = "33";
```
`userId` can be either a number or a string.

### Union types with Objects
```ts
type User = {
    userName: string;
    userId: number;
}

type Admin = {
    adminName: string;
    adminId: number;
}

let eren: User | Admin = {
    userName: "Eren Yaeger",
    userId: 123,
}
```
Eren can be **User or Admin** but not **a mix of both at the same time**.

```ts
eren = {
    adminName: "Eren",
    adminId: 456
}
```

### Union type with Function

```ts
const getDbId = (id: number | string) => {
    if(typeof id === "string") {
        id.toLocaleLowerCase();
    }
};

getDbId(3);
getDbId("3");
```
`id` can be either number or string.

### Union type with Array

```ts
const arr: number[] | string[] = [1, 2, 3]
```
It means the array can either contain all numbers or all strings not combination of both.

```ts
const arr: (number | string)[] = [1, 2, "3", 4];
```
Now the array can contain mix of both numbers and strings.


## Tuple
A tuple type is another sort of Array type that knows exactly how many elements it contains, and exactly which types it contains at specific positions.

```ts
const tarr : [number, string, boolean] = [12, "hello", true];
```
Here, Index 0 must be a number, Index 1 must be a string and Index 2 must be a boolean.

## Enums
`enum` in TypeScript is used to define a set of named constants.

### Numeric Enums (default)
TypeScript automatically assigns numbers (0, 1, 2, …).

```ts
enum Direction {
  Up,
  Down,
  Left,
  Right
}

console.log(Direction.Up); // 0
console.log(Direction.Right); // 3
```
Auto-increment
```ts
enum Status {
  Pending = 5,
  Approved,   // 6
  Rejected    // 7
}
```
### String Enums
```ts
enum Role {
  Admin = "ADMIN",
  User = "USER",
  Guest = "GUEST",
}
```
These do not auto-increment, each must have a value.

### Reverse Mapping (Only for Numeric Enums!)
```ts
enum Color {
  Red,
  Green,
  Blue
}

console.log(Color.Red);    // 0
console.log(Color[0]);     // "Red"  (reverse map)
```

### Const Enums (optimized)
These DO NOT generate JS code — faster & smaller build.

```ts
const enum Directions {
  Up,
  Down,
}

const move = Directions.Up;
```
In compiled JS:
```js
const move = 0; // inlined
```
> But you cannot use reverse mapping with const enums.