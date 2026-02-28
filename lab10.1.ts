interface User {
    readonly id: number;
    name: string;
    age: number;
}

const user: User = {
    id: 1,
    name: "Kunala",
    age: 19
};

console.log("User ID:", user.id);
console.log("User Name:", user.name);
console.log("User Age:", user.age);

