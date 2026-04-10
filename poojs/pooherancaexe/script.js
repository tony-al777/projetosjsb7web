class Person {
    age = 0;
    constructor(name){
        this.name = name;
    }

    sayHi(){
        console.log('$(this.name) dis OI');
    }
}


class Student extends Person {
    constructor(name, id) {
        super(name);
        this.id = id;
    
    }
}


let p1 = new Student("Jorge", 1);
p1.age = 20;
p1.sayHi();

console.log('$(p1.name) tem $(p1.age) anos e matricula #$(p1.id)');
    

//factory class


class Person{
    age = 0
    constructor(name){
        this.name = name;
    }
}

function createPerson(name, age){
    let p = new Person(name);
    p.age = age;
    return p;
}

let p1 = createPerson("Lucas", 33);


conaole.log('$(p1.name) tem $(p1.age) anos.');