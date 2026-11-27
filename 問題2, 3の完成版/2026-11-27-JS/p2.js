const wrap = document.createElement('div');

wrap.style.cssText = `
  width: 100vw;
  height: 100vh;
  position: absolute;
  left: 0;
  top: 0;
`;

const pages = [];

for (let i = 0; i < 3; i++) {
    const box = document.createElement('div');

    box.style.cssText = `
        width: 50px;
        height: 50px;
        background-color: red;
        top: 50px;
        left: ${50 + i * 60}px;
        position: absolute;
        z-index: 10;
    `;

    box.addEventListener('click', async () => {

        pages.forEach(page => {
            page.style.display = 'none';
        });

        pages[i].style.display = 'block';

        box.style.backgroundColor = 'green';

        await box.animate([
            { transform: 'scale(1)' },
            { transform: 'scale(1.5)' },
            { transform: 'scale(1)' }
        ], {
            duration: 500,
            iterations: 1

        }).finished;
        await box.animate([
            { transform: 'translateX(10px)' },
            { transform: 'translateX(-10px)' },
            { transform: 'translateX(0)' }
        ], {
            duration: 500,
            iterations: 1
        }).finished;     

    });

    wrap.appendChild(box);
}

for (let i = 0; i < 3; i++) {
    const page = document.createElement('section');

    page.style.cssText = `
        width: 100vw;
        height: 100vh;
        background-color: #999;
        top: 0;
        left: 0;
        position: absolute;
        display: none;
    `;

    page.textContent = `Page ${i + 1}`;

    pages.push(page);
    wrap.appendChild(page);
}

document.body.appendChild(wrap);