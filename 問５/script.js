document.body.style.display = 'flex';

let colors = ['pink', 'lightblue', 'lavender'];

for (let i = 0; i < 3; i++) {
    let box = document.createElement('div');
    box.style.width = '100px';
    box.style.height = '100px';
    box.style.border = '1px solid black';
    box.style.backgroundColor = colors[i];
    box.style.margin = '20px';
    document.body.appendChild(box);

    box.addEventListener('click', function () {
        document.body.style.backgroundColor = colors[i];

        let scaleAnim = box.animate(
            [
                { transform: 'scale(1)' },
                { transform: 'scale(1.5)' },
                { transform: 'scale(1)' }
            ],
            {
                duration: 400
            }
        );

        scaleAnim.onfinish = function () {
            box.animate(
                [
                    { transform: 'translateX(10px)' },
                    { transform: 'translateX(-10px)' },
                    { transform: 'translateX(0px)' }
                ],
                {
                    duration: 200,
                    iterations: 2
                }
            );
        };
    });
}