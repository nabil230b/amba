=// 1. Integrasi YouTube Player API
let player;
function onYouTubeIframeAPIReady() {
    player = new YT.Player('player', {
        height: '0',
        width: '0',
        videoId: 'R9NstXNnEps', // ID Video dari link Anda
        playerVars: {
            'autoplay': 0,
            'controls': 0,
            'loop': 1,
            'playlist': 'R9NstXNnEps' // Diperlukan untuk looping
        },
        events: {
            'onReady': onPlayerReady
        }
    });
}

function onPlayerReady(event) {
    console.log("Musik siap diputar!");
}

// 2. Membuat Efek Salju Pink
const snowContainer = document.getElementById('snowContainer');

function createSnowflake() {
    const flake = document.createElement('div');
    flake.classList.add('snow-flake');
    
    const size = Math.random() * 8 + 4 + 'px';
    flake.style.width = size;
    flake.style.height = size;
    
    flake.style.left = Math.random() * 100 + 'vw';
    flake.style.animationDuration = Math.random() * 3 + 4 + 's';
    flake.style.opacity = Math.random() * 0.7 + 0.3;

    if(snowContainer) snowContainer.appendChild(flake);

    setTimeout(() => { flake.remove(); }, 7000);
}

// Jalankan animasi salju
setInterval(createSnowflake, 150);

// 3. Logika Buka Kado & Putar Musik
const openBtn = document.getElementById('openBtn');
const giftSection = document.getElementById('giftSection');
const messageCard = document.getElementById('messageCard');

openBtn.addEventListener('click', () => {
    // Putar lagu saat tombol diklik (Interaksi User)
    if (player && player.playVideo) {
        player.playVideo();
    }

    // Animasi menghilang kado
    giftSection.style.transition = '0.8s';
    giftSection.style.opacity = '0';
    giftSection.style.transform = 'scale(0.8) translateY(-50px)';

    setTimeout(() => {
        giftSection.classList.add('hidden');
        messageCard.classList.remove('hidden');
        
        // Ubah background agar lebih hidup
        document.body.style.background = 'linear-gradient(135deg, #4b6cb7, #182848)';
    }, 800);
});