/* Prototypes are the way to do inheritence in JS */

const student = {
    "name": "Ashish",
    setName(name)
    {
        this.name = name
    }
}

const person = Object.create(student);

person["age"] = 21;
person.setName("Nj")

console.log(person["name"])
console.log(student["name"])

/* ES6 -> Same example using classes */

class Student {
    constructor(name) {
        this.name = name;
    }

    displayName() {
        console.log(this.name);
    }
}

class Temp extends Student {
    bark() {
        console.log("bark");
    }
}

let t = new Temp("Ashish");

t.displayName(); // Ashish
t.bark();        // bark


/* Prototype Chaining */
const grandParent = {
    "city": "Banaglore"
}

const parent = Object.create(grandParent)

parent.name = "Ashsih"

const child = Object.create(parent)

child.age = 25;

console.log(child)
console.log(child.name)