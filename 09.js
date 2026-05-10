'use strict'

console.log('hello world');



const a = document.getElementById('link');
const img = a.firstElementChild;

console.log(`元のリンクURL: ${a.href}`);
a.href = 'https://loremflickr.com/320/240/dog';

console.log(`元の画像ソース: ${img.src}`);
img.src = 'https://loremflickr.com/320/240/dog';

const テキストノード = document.createTextNode('テキスト');
let textNode;

if(a.target == '_blank') {
    textNode = document.createTextNode('別のタブで開きます');
} else {
    textNode = document.createTextNode('同じタブで開きます');
}

const br = document.createElement('br');

p.classList.toggle('mystyle');
