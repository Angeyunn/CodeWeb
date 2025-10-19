document.addEventListener('DOMContentLoaded', () => {

    // Lấy các phần tử
    const introScreen = document.getElementById('intro-screen');
    const infoScreen = document.getElementById('info-screen');
    const gameScreen = document.getElementById('game-screen');
    const finalScreen = document.getElementById('final-screen');

    const introText = document.getElementById('intro-text');
    const introBtn = document.getElementById('intro-btn');
    const progressBar = document.getElementById('progress-bar');

    const sendQ1 = document.getElementById('send-q1');
    const sendQ2 = document.getElementById('send-q2');
    const sendQ3 = document.getElementById('send-q3');
    const chatQ2 = document.getElementById('chat-q2');
    const chatA2 = document.getElementById('chat-a2');
    const chatQ3 = document.getElementById('chat-q3');
    const chatA3 = document.getElementById('chat-a3');
    const inputName = document.getElementById('info-name');
    const inputRelation = document.getElementById('info-relation');

    const loveBtn1 = document.getElementById('love-btn-1');
    const loveBtn2 = document.getElementById('love-btn-2');
    const dodgeBtns = document.querySelectorAll('.dodge-btn');
    const heartContainer = document.getElementById('heart-container');
    const confettiContainer = document.getElementById('confetti-container');
    const finalConfettiContainer = document.getElementById('final-confetti-container');
    const finalMessageText = document.getElementById('final-message-text');

    const finalImg1 = document.getElementById('final-img-1');
    const finalImg2 = document.getElementById('final-img-2');
    const finalImg3 = document.getElementById('final-img-3');
    const finalImagesDiv = document.getElementById('final-images');

    // Âm thanh
    const clickSound = document.getElementById('click-sound');
    const popSound = document.getElementById('pop-sound');
    const bgMusic = document.getElementById('bg-music');

    let clickCount = 0;
    let isAudioInitialized = false;
    let isGameActive = false;
    
    // Câu chào 20/10
    const initialIntroText = "Bấm vào đây để nhận lời chúc 20/10 đặc biệt 🌹";
    
    const teaseMessages = [
        "Ơ… sao không ra ta…",
        "Chắc tại em đáng yêu quá, hệ thống bị lag 🩷",
        "Đợi chút, đang nạp 100% năng lượng yêu thương…"
    ];
    
    // Lời chúc cuối
    const finalMessageParts = [
        "Chúc nàng công chúa mỗi ngày luôn rạng rỡ,",
        "luôn hạnh phúc.",
        "Anh ở đây chỉ để nói rằng anh thương em rất nhiềuuuuu ❤️"
    ];

    // --- Giai đoạn 1: Typewriter ---
    function typewriter(text, element, callback) {
        let i = 0;
        element.innerHTML = "";
        element.classList.add('typing');
        element.style.width = '0';
        
        const typeTime = text.length * 50; // 50ms mỗi chữ
        element.style.animation = `typing ${typeTime}ms steps(${text.length}, end), blink-caret 0.75s step-end infinite`;
        element.style.width = 'auto';

        function type() {
            if (i < text.length) {
                element.innerHTML += text.charAt(i);
                clickSound.play().catch(e => {});
                i++;
                setTimeout(type, 50);
            } else {
                element.classList.remove('typing');
                element.style.animation = 'blink-caret 0.75s step-end infinite';
                if (callback) callback();
            }
        }
        type();
    }
    
    // Bắt đầu gõ chữ khi tải trang
    typewriter(initialIntroText, introText);

    // Mở khóa âm thanh khi user click
    function initAudio() {
        if (isAudioInitialized) return;
        clickSound.play().then(() => clickSound.pause()).catch(e => {});
        popSound.play().then(() => popSound.pause()).catch(e => {});
        bgMusic.play().then(() => bgMusic.pause()).catch(e => {});
        isAudioInitialized = true;
    }

    // --- Giai đoạn 2: Trêu ---
    introBtn.addEventListener('click', () => {
        initAudio(); // Mở khóa âm thanh

        // Chớp nền
        document.body.classList.add('flash');
        setTimeout(() => document.body.classList.remove('flash'), 300);

        if (clickCount < teaseMessages.length) {
            popSound.play().catch(e => {});
            introText.classList.remove('bounce');
            void introText.offsetWidth; // Trigger reflow
            
            introText.innerText = teaseMessages[clickCount];
            introText.style.animation = 'none'; // Tắt gõ chữ
            introText.classList.add('bounce');
            
            if (clickCount === 2) {
                // Hiển thị thanh progress và chuyển sang chat
                progressBar.classList.remove('hidden');
                introBtn.classList.add('hidden');
                setTimeout(transitionToInfo, 2500); // Chờ 2.5s
            }
            
            clickCount++;
        }
    });

    // --- Giai đoạn 2.5: Chatbox ---
    function transitionToInfo() {
        introScreen.classList.remove('active');
        infoScreen.classList.add('active');
        popSound.play().catch(e => {});
        inputName.focus(); // Focus vào ô đầu tiên
    }

    sendQ1.addEventListener('click', () => {
        if (inputName.value.trim() === "") {
            inputName.style.animation = "shake 0.5s ease";
            setTimeout(() => inputName.style.animation = "", 500);
            return;
        }
        popSound.play().catch(e => {});
        
        document.getElementById('chat-q1').style.opacity = "0.5";
        document.getElementById('chat-a1').style.opacity = "0.5";
        inputName.disabled = true;
        sendQ1.disabled = true;

        chatQ2.classList.remove('hidden');
        chatA2.classList.remove('hidden');
        inputRelation.focus();
    });

    sendQ2.addEventListener('click', () => {
        if (inputRelation.value.trim() === "") {
            inputRelation.style.animation = "shake 0.5s ease";
            setTimeout(() => inputRelation.style.animation = "", 500);
            return;
        }
        popSound.play().catch(e => {});

        chatQ2.style.opacity = "0.5";
        chatA2.style.opacity = "0.5";
        inputRelation.disabled = true;
        sendQ2.disabled = true;

        chatQ3.classList.remove('hidden');
        chatA3.classList.remove('hidden');
    });
    
    sendQ3.addEventListener('click', () => {
        popSound.play().catch(e => {});
        
        const chatContainer = document.querySelector('#info-screen .chat-container');
        const loadingBubble = document.createElement('div');
        loadingBubble.classList.add('chat-bubble', 'bot');
        loadingBubble.innerHTML = "<p>Đang chuẩn bị quà... 🎁</p>";
        chatContainer.appendChild(loadingBubble);

        setTimeout(transitionToGame, 1500); // Chờ 1.5s
    });


    // --- Giai đoạn 3: Mini Game ---
    function transitionToGame() {
        infoScreen.classList.remove('active');
        gameScreen.classList.add('active');
        document.body.classList.add('game-bg');
        isGameActive = true;
        
        dodgeMouse(); // Kích hoạt né chuột
    }

    function dodgeMouse() {
        dodgeBtns.forEach(btn => {
            btn.addEventListener('mouseover', dodge);
        });
        // Tắt né chuột sau 2 giây
        setTimeout(() => {
            dodgeBtns.forEach(btn => {
                btn.removeEventListener('mouseover', dodge);
                btn.style.transform = 'translate(0, 0)';
            });
        }, 2000);
    }
    function dodge(e) {
        const btn = e.target;
        const x = (Math.random() - 0.5) * 100;
        const y = (Math.random() - 0.5) * 100;
        btn.style.transform = `translate(${x}px, ${y}px)`;
    }

    loveBtn1.addEventListener('click', onLoveClick);
    loveBtn2.addEventListener('click', onLoveClick);

    function onLoveClick() {
        createFlyingHeart();
        launchConfetti(confettiContainer, 20); // Tung ít confetti
    }

    function createFlyingHeart() {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        heart.innerText = '❤️';
        
        const startX = Math.random() * 80 + 10;
        const endX = startX + (Math.random() - 0.5) * 100;
        const duration = Math.random() * 2 + 3; // 3-5 giây

        heart.style.setProperty('--start-x', `${startX}%`);
        heart.style.setProperty('--end-x', `${endX}%`);
        heart.style.animation = `flyBezier ${duration}s linear`;
        
        heart.addEventListener('click', () => catchHeart(heart));
        heart.addEventListener('animationend', () => heart.remove());
        heartContainer.appendChild(heart);
    }

    function launchConfetti(containerEl, count = 50) {
        const hearts = ['❤️', '💖', '💗', '💕', '✨', '🌟'];
        for (let i = 0; i < count; i++) {
            const confetti = document.createElement('div');
            confetti.classList.add('confetti');
            confetti.innerText = hearts[Math.floor(Math.random() * hearts.length)];
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.animationDelay = Math.random() * 2 + 's';
            confetti.style.animationDuration = Math.random() * 2 + 3 + 's';
            confetti.style.fontSize = Math.random() * 1 + 0.8 + 'em';
            
            confetti.addEventListener('animationend', () => confetti.remove());
            containerEl.appendChild(confetti);
        }
    }

    function catchHeart(heartEl) {
        if (!isGameActive) return;
        isGameActive = false; // Ngăn click nhiều lần
        
        const rect = heartEl.getBoundingClientRect();
        const containerRect = heartContainer.getBoundingClientRect();

        // Tạo hiệu ứng nổ
        const explosion = document.createElement('div');
        explosion.classList.add('light-explosion');
        explosion.style.left = `${rect.left - containerRect.left + rect.width / 2 - 75}px`;
        explosion.style.top = `${rect.top - containerRect.top + rect.height / 2 - 75}px`;
        heartContainer.appendChild(explosion);
        
        explosion.addEventListener('animationend', () => {
            explosion.remove();
            showFinalMessage(); // Chuyển sang màn hình cuối
        });

        heartEl.remove(); // Xóa trái tim
    }


    // --- Giai đoạn 4: Kết ---
    function showFinalMessage() {
        gameScreen.classList.remove('active');
        finalScreen.classList.add('active');
        document.body.classList.remove('game-bg'); // Reset nền
        finalImagesDiv.style.backgroundColor = 'rgba(255,255,255,0.5)';

        bgMusic.currentTime = 0;
        bgMusic.play().catch(e => {}); // Bật nhạc nền

        finalMessageText.innerHTML = "";
        
        let currentImageIndex = 0;
        const images = [finalImg1, finalImg2, finalImg3];

        function displayNextPart(index) {
            if (index < finalMessageParts.length) {
                const part = finalMessageParts[index];
                const words = part.split(' ');
                
                // Hiển thị ảnh tương ứng
                if (images[currentImageIndex]) {
                    images.forEach(img => img.classList.remove('active')); // Ẩn ảnh cũ
                    images[currentImageIndex].classList.add('active'); // Hiện ảnh mới
                }

                let wordIndex = 0;
                function displayWord() {
                    if (wordIndex < words.length) {
                        const span = document.createElement('span');
                        span.innerText = words[wordIndex] + ' ';
                        finalMessageText.appendChild(span);
                        
                        setTimeout(() => {
                            span.classList.add('visible');
                        }, 50); // Hiện từng từ
                        
                        wordIndex++;
                        setTimeout(displayWord, 100); // Chờ 100ms cho từ tiếp theo
                    } else {
                        // Chờ 1.5s trước khi hiện phần tiếp theo
                        setTimeout(() => {
                            currentImageIndex++;
                            displayNextPart(index + 1);
                        }, 1500);
                    }
                }
                displayWord();

                // Nếu là phần cuối, tung confetti
                if (index === finalMessageParts.length - 1) {
                    finalConfettiContainer.classList.remove('hidden');
                    launchConfetti(finalConfettiContainer, 100); // Tung nhiều confetti
                }
            }
        }
        
        displayNextPart(0); // Bắt đầu hiển thị lời chúc
    }
});