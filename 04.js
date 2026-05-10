'use script';

console.log('hello world');
for(let i = 0; i < 5; i += 1){
    console.log('hello world');
}

for(let biscuit = 1; biscuit <=128; biscuit *=2){
    console.log(`ポケットをたたくとビスケットが${biscuit}つ`);
}

for(let num = 1; num <=10; num += 1){
if(num % 5 == 0){
    continue;
}
console.log(num);
}
console.log('for文から出ました');

for (const data of [1, 2, 'dog!', 1, 2, 'cat!']){
    console.log(data);
}

const element = document.createElement('p');
element.textContent = 'hello world';
console.log(element);

const u1 =document.getElementById('list');
for(let i = 0; i < 5; i += 1){
    const li = document.createElement('li');
    li.textContent = `子要素${i}号`;
    u1.appendChild(li);
}