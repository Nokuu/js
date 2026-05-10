'use strict';

console.log('Hello world');

const lis = document.getElementsByTagName('li');
console.log(lis);
const lisArray = Array.from(lis);

for(const li of lisArray){
    console.log(li.textContent);
}

lisArray.forEach((li) => li.textContent = 'DOM!!');

 const ps = document.getElementsByClassName('explain');
 console.log(ps);
 const inputs = document.getElementsByName('dom');
 console.log(inputs);
 const a = document.getElementById('link');
 console.log(a);
 const p = a.parentElement;
 console.log(p);
 const img =a.firstElementChild;
 console.log(img);
const u1 = document.getElementById('list');

const li3 = u1.lastElementChild;
console.log(li3.textContent);

const li2 = li3.previousElementSibling;
console.log(li2.textContent);

const li1 = li2.previousElementSibling;
console.log(li1.textContent);