let btn1 = document.getElementById('btn1');
let btn2 = document.getElementById('btn2');
let btn3 = document.getElementById('btn3');

let wrapper = document.getElementById('wrapper');

btn1.addEventListener('click', function () {
    wrapper.animate(
        [
            { transform: 'translateX(0%)' }
        ],
        {
            duration: 500,
            fill: 'forwards',
            easing: 'ease'
        }
    );
});

btn2.addEventListener('click', function () {
    wrapper.animate(
        [
            { transform: 'translateX(-33.333%)' }
        ],
        {
            duration: 500,
            fill: 'forwards',
            easing: 'ease'
        }
    );
});

btn3.addEventListener('click', function () {
    wrapper.animate(
        [
            { transform: 'translateX(-66.666%)' }
        ],
        {
            duration: 500,
            fill: 'forwards',
            easing: 'ease'
        }
    );
});