let btn1 = document.getElementById('btn1');
let btn2 = document.getElementById('btn2');
let btn3 = document.getElementById('btn3');

let wrapper = document.getElementById('wrapper');

btn1.addEventListener('click', function () {
    wrapper.style.transform = 'translateX(0%)';
});

btn2.addEventListener('click', function () {
    wrapper.style.transform = 'translateX(-33.333%)';
});

btn3.addEventListener('click', function () {
    wrapper.style.transform = 'translateX(-66.666%)';
});