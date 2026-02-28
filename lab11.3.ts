interface StudentList {
    name: string;
    marks: number;
}
let students: StudentList[] = [
    { name: "sunny", marks: 85 },
    { name: "bhuvaneshwar", marks: 87 },
    { name: "sulochana", marks: 92 }
];
for (let i = 0; i < students.length; i++) {
    console.log("Name:", students[i].name);
    console.log("Marks:", students[i].marks);
}