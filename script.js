let image = document.querySelector('main section #image img');
image.addEventListener('mouseover', (dets)=>{
    document.body.style.setProperty('--x', Math.floor(Math.random()*256));
    document.body.style.setProperty('--y', Math.floor(Math.random()*256));
    document.body.style.setProperty('--z', Math.floor(Math.random()*256));
});