function greetUser(name: string, title: string = "Ms."): void {
    if (title) {
        console.log(`Hello, ${title} ${name}!`);
    } else {
        console.log(`Hello, ${name}!`);
    }
}
greetUser("Kalpana");          
greetUser("sulochana", "Dr.");     
