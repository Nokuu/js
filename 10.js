'use strict';

const button = document.querySelector('button');
console.log(button);
button.addEventListener('click', () => {
    const p = document.getElementById('target');
    p.style.fontSize = '1em';
});

const img = document.querySelector('img');

img.addEventListener('click', () => {
    img.src = 'https://github.com/ugok-girls.png';
});

img.addEventListener('click', (ev) => {
    ev.currentTarget.src = 'https://github.com/ugok-girls.png';
});
img.addEventListener('click', (ev) => {
    const p =document.createElement('p');
    p.textContent = `X:${ev.offsetX} Y:${ev.offsetY}`;
    document.body.insertBefore(p,img.nextElementSibling);
});

window.addEventListener('resize', () => {
    const P = document.getElementById('target');
    P.style.backgroundColor = 'gold';
});

const a = document.createElement('a');
a.href = 'https://zenn.dev/ojk';
a.textContent = 'リンク先に飛びます';
const script = document.querySelector('script');
document.body.insertBefore(a,script);
button.addEventListener('click', () => {
    a.textContent = 'リンク先に飛びません';
    a.addEventListener('click',(ev) => {
        ev,preventDefault();
    });
});