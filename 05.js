'use strict';

const etoList =['ネズミ','ウシ','トラ','ウサギ'];
const u1 =document.getElementById('list');
for(const eto of etoList){
    const li =document.createElement('li');
    li.textContent = eto;
    u1.appendChild(li);
}

const numList = [1,2,3,4,5,6,7,8];

for(const num of numList){
    if(num % 2 == 0){
        const li = document.createElement('li');
        li.textContent = 'No.' + num;
        u1.appendChild(li);
    }
}