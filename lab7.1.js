function greetUser(name, title) {
    if (title) {
        console.log("Hello, ".concat(title, " ").concat(name, "!"));
    }
    else {
        console.log("Hello, ".concat(name, "!"));
    }
}
greetUser("Kalpana");
greetUser("Kalpana", "Ms.");
