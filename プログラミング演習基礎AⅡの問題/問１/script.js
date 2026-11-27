let div = document.createElement('div');

div.style.width = '200px';
div.style.height = '150px';
div.style.border = '1px solid black';
div.style.backgroundColor = 'yellow';

div.addEventListener('click', function () {
    div.remove();
});

document.body.appendChild(div);