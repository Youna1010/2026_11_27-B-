document.documentElement.style.height = '100%';
document.body.style.height = '100%';
document.body.style.margin = '0';
document.body.style.overflow = 'hidden';

let btnArea = document.createElement('div');
btnArea.style.position = 'fixed';
btnArea.style.top = '30px';
btnArea.style.left = '30px';
btnArea.style.zIndex = '10';
btnArea.style.display = 'flex';
btnArea.style.gap = '10px';
document.body.appendChild(btnArea);

let colors = [
    '#ffe4e1', '#e0f7fa', '#fff9c4', '#e8f5e9', '#f3e5f5',
    '#fff3e0', '#e8eaf6', '#fce4ec', '#e0f2f1', '#f9fbe7'
];

let pages = [];

function makeBox(num) {
    let btn = document.createElement('button');
    btn.textContent = num + 1;
    btn.style.width = '45px';
    btn.style.height = '45px';
    btn.style.border = '1px solid black';
    btn.style.backgroundColor = colors[num];
    btn.style.fontSize = '18px';
    btn.style.cursor = 'pointer';
    btnArea.appendChild(btn);

    let page = document.createElement('div');
    page.textContent = num + 1;
    page.style.position = 'fixed';
    page.style.top = '0';
    page.style.left = '0';
    page.style.width = '100%';
    page.style.height = '100%';
    page.style.justifyContent = 'center';
    page.style.alignItems = 'center';
    page.style.fontSize = '60px';
    page.style.backgroundColor = colors[num];

    if (num === 0) {
        page.style.display = 'flex';
    } else {
        page.style.display = 'none';
    }

    document.body.appendChild(page);
    pages.push(page);
    btn.addEventListener('click', function () {
        for (let i = 0; i < pages.length; i++) {
            pages[i].style.display = 'none';
        }
        page.style.display = 'flex';
        page.animate(
            [
                { transform: 'translateX(100%)' },
                { transform: 'translateX(0%)' }
            ],
            {
                duration: 400,
                easing: 'ease'
            }
        );
    });
}

for (let i = 0; i < 10; i++) {
    makeBox(i);
}