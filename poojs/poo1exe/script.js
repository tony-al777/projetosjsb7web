class Person {

    steps = 0
    age = 0

    constructor(name, age){
        this.name = name; 
    }

    takeaStep(){
      this.steps++;  
    }

    setAge(newAge){
        if(typeof newAge == 'number'){
           this.age = newAge; 
        }else{
            console.log('Idade não aceita. (só números');
        }
        
    }


}

let p1 = new Person("joão");
let p2 = new Person("Maria");
let p3 = new Person("Pedro");

p1.setAge(20);


console.log('P1 = $(p1.name) tem $(p1.age) anos');
console.log('P2 = $(p2.name) tem $(p2.age) anos');
console.log('P3 = $(p3.name) tem $(p3.age) anos');


p1.takeaStep();
console.log('Passos de $(p1.name); $(p1.steps)');