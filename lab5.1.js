function greetUser(name, title) {
    if (title === void 0) { title = "Mr./Ms."; }
    if (title) {
        console.log("Hello, ".concat(title, " ").concat(name, "!"));
    }
    else {
        console.log("Hello, ".concat(name, "!"));
    }
}
greetUser("Kalpana");
greetUser("sulochana", "Dr.");
