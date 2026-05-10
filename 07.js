'use strict';

console.log('hello world');

const obj = {
    name: 'OJK',
    sayHello() {
console.log(`hello ${this.name}`);
    },
    sayHelloTwice(){
        this.sayHello();
        this.sayHello();
    }
};

obj.sayHello();

obj.name = '桃太郎';
obj.sayHelloTwice();