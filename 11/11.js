'use strict'

const list = [
    'images/01.png',
    'images/02.png',
    'images/03.png',
    'images/04.png',
    'images/05.png',
    'images/06.png',
    'images/07.png',
    'images/08.png',
    'images/09.png',
    'images/10.png',
]; 
const img = document.getElementById('main');
  const [leftArrow,rightArrow] = document.getElementsByTagName('span');

   let imgN = 0;

  const p = document.createElement('p');
  p.style.color = 'lightgray';

  const div = document.getElementById('photo');
  div.insertBefore(p, img.nextElementSibling);
  document.addEventListener('DOMContentLoaded', () => {
    img.src = list[imgN];
    p.textContent = `${imgN + 1} / ${list/length}`;
  });
  function setImage() {
    img.src = list[imgN];
    p.textContent = `${imgN + 1} / ${list.length}`;
  }

  leftArrow.addEventListener('click', () => {
    imgN -= 1;
    if (imgN < 0) {
      imgN = 0;
    }
    setImage();
  });

  rightArrow.addEventListener('click', () => {
  imgN += 1;
  if(imgN >= list.length){
    imgN = list.length - 1;
  }
  img.src = list[imgN];
    setImage();
  });