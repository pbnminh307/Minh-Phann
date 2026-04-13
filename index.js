const btn = document.getElementById("musicBtn");
const music = document.getElementById("bgMusic");

let isPlaying = false;

btn.addEventListener("click", () => {
    if (isPlaying) {
        music.pause();
    } else {
        music.play();
    }
    isPlaying = !isPlaying;
});


const draggables = document.querySelectorAll('.chungnhan, .anhcuoi, .caybut, .dieukien, .huyhieu, .bongtai, .canhdong, .huyhieu2');

draggables.forEach(el => {
    let isDragging = false;
    let offsetX, offsetY;


    el.addEventListener('dragstart', (e) => e.preventDefault());

    el.addEventListener('mousedown', (e) => {
        isDragging = true;
        el.classList.add('active');

        offsetX = e.clientX - el.offsetLeft;
        offsetY = e.clientY - el.offsetTop;
    });

    document.addEventListener('mousemove', (e) => {
        if (!isDragging) return;

        el.style.left = (e.clientX - offsetX) + 'px';
        el.style.top = (e.clientY - offsetY) + 'px';
    });

    document.addEventListener('mouseup', () => {
        isDragging = false;
        el.classList.remove('active');
    });

    let z = 10;

el.addEventListener('mousedown', () => {
    z++;
    el.style.zIndex = z;

});
});


const tray = document.querySelector('.tray1');

tray.addEventListener('click', () => {
    tray.classList.toggle('active');
});

const trayImg = document.querySelector('.tray1');
const container = document.querySelector('.traycontainer');

trayImg.addEventListener('click', (e) => {
    e.stopPropagation();
    container.classList.toggle('active');
});


const container2 = document.querySelector('.traycontainer2');
const tray2 = container2.querySelector('.tray2');

tray2.addEventListener('click', (e) => {
    e.stopPropagation();
    container2.classList.toggle('active');
});


const container3 = document.querySelector('.traycontainer3');
const tray3 = document.querySelector('.tray3');

tray3.addEventListener('click', (e) => {
    e.stopPropagation();
    container3.classList.toggle('active');
});


const container4 = document.querySelector('.traycontainer4');
const tray4 = document.querySelector('.tray4');

tray4.addEventListener('click', (e) => {
    e.stopPropagation();
    container4.classList.toggle('active');
});

const container5 = document.querySelector('.traycontainer5');
const tray5 = document.querySelector('.tray5');

tray5.addEventListener('click', (e) => {
    e.stopPropagation();
    container5.classList.toggle('active');
});

const container6 = document.querySelector('.traycontainer6');
const tray6 = document.querySelector('.tray6');

tray6.addEventListener('click', (e) => {
    e.stopPropagation();
    container6.classList.toggle('active');
});

const nhanvat = document.querySelector('.nhanvat');
const tham = document.querySelector('.tham');

window.addEventListener('scroll', () => {
    let rect = tham.getBoundingClientRect();

  
    if (rect.top < window.innerHeight && rect.bottom > 0) {
        
        let progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);

        progress = Math.max(0, Math.min(1, progress));

        let moveX = progress * 6400; 

        nhanvat.style.transform = `translateX(${moveX}px)`;
    }
});

