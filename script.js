const noBtn = document.querySelector("#noBtn");
const horror = document.querySelector(".horror");

noBtn.addEventListener('click', () => {
    horror.style.display = 'flex';

    setTimeout( () => {
        horror.style.display = 'none';
        noBtn.parentElement.remove();
        document.querySelector('.answer').classList.add('center');  
    }, 3000);
})


let hoverCount = 0;
const MAX_HOVERS = 4;

if (window.matchMedia('(hover: hover)').matches) {
    noBtn.addEventListener('mouseenter', () => {
        if (hoverCount >= MAX_HOVERS) return;

        hoverCount++;

        const parent = noBtn.parentElement;
        const parentRect = parent.getBoundingClientRect();

        const maxX = parentRect.width - noBtn.offsetWidth;
        const maxY = parentRect.height - noBtn.offsetHeight;

        const randomX = Math.random() * maxX;
        const randomY = Math.random() * maxY;

        noBtn.style.left = `${randomX}px`;
        noBtn.style.top = `${randomY}px`;
    });
}

const yesBtn = document.querySelector('.answer-yes button');
const card = document.querySelector('.card');

yesBtn.addEventListener('click', () => {
    card.innerHTML = `
        <div class="final-content">
            <h2>💜 Ура! 💜</h2>
            <p>Теперь ты официально моя Валентинка</p>
            <img src="pepe no bg.png">
        </div>
    `;
});