// ==========================================
        // 1. Gentle HTML5 Canvas Snowfall Animation
        // ==========================================
        const canvas = document.getElementById('snow-canvas');
        const ctx = canvas.getContext('2d');
        const snowToggleBtn = document.getElementById('snow-toggle');
        const snowLabel = document.getElementById('snow-label');
        const snowDot = document.getElementById('snow-dot');

        let snowEnabled = true;
        let animationFrameId = null;
        let snowflakes = [];

        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }

        function createSnowflakes() {
            const count = Math.min(75, Math.floor(window.innerWidth / 18));
            snowflakes = Array.from({ length: count }, () => ({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                radius: Math.random() * 2.2 + 0.7,
                speedY: Math.random() * 0.65 + 0.25,
                speedX: Math.random() * 0.35 - 0.175,
                opacity: Math.random() * 0.45 + 0.15
            }));
        }

        function drawSnow() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            if (!snowEnabled) return;

            for (const flake of snowflakes) {
                ctx.beginPath();
                ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(249, 245, 238, ${flake.opacity})`;
                ctx.fill();

                flake.y += flake.speedY;
                flake.x += flake.speedX;

                if (flake.y > canvas.height) {
                    flake.y = -5;
                    flake.x = Math.random() * canvas.width;
                }
                if (flake.x > canvas.width) flake.x = 0;
                if (flake.x < 0) flake.x = canvas.width;
            }
            animationFrameId = requestAnimationFrame(drawSnow);
        }

        snowToggleBtn.addEventListener('click', () => {
            snowEnabled = !snowEnabled;
            snowLabel.textContent = snowEnabled ? 'Snow On' : 'Snow Off';
            snowDot.classList.toggle('bg-champagne', snowEnabled);
            snowDot.classList.toggle('bg-ivory/30', !snowEnabled);

            if (snowEnabled) {
                drawSnow();
            } else {
                cancelAnimationFrame(animationFrameId);
                ctx.clearRect(0, 0, canvas.width, canvas.height);
            }
        });

        window.addEventListener('resize', () => {
            resizeCanvas();
            createSnowflakes();
        });

        // ==========================================
        // 2. Live Countdown to Christmas 2026 / NY 2027
        // ==========================================
        const countdownText = document.getElementById('countdown-text');

        function updateFestiveStatus() {
            const now = new Date();
            const christmas2026 = new Date('2026-12-25T00:00:00');
            const newYear2027 = new Date('2027-01-01T00:00:00');

            if (now < christmas2026) {
                const diff = christmas2026 - now;
                const hours = Math.floor(diff / (1000 * 60 * 60));
                const mins = Math.floor((diff / (1000 * 60)) % 60);
                const secs = Math.floor((diff / 1000) % 60);
                countdownText.textContent = `${hours}h ${mins}m ${secs}s until Christmas Day 2026`;
            } else if (now < newYear2027) {
                const diff = newYear2027 - now;
                const days = Math.floor(diff / (1000 * 60 * 60 * 24));
                const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
                countdownText.textContent = `Merry Christmas! ${days}d ${hours}h until New Year 2027`;
            } else {
                countdownText.textContent = `Happy New Year 2027! Wishing you the very best.`;
            }
        }

        // ==========================================
        // 3. Interactive Greeting Card / Envelope
        //    + Playful "Namamasko Po!" QR Modal
        // ==========================================
        const envelopeWrapper = document.getElementById('envelope-wrapper');
        const envelopeTrigger = document.getElementById('envelope-trigger');
        const envelopeHint = document.getElementById('envelope-hint');
        const envelopeBadge = document.getElementById('envelope-badge');
        const openCardCta = document.getElementById('open-card-cta');
        const reopenQrBtn = document.getElementById('reopen-qr-btn');

        const qrModal = document.getElementById('qr-modal');
        const qrModalClose = document.getElementById('qr-modal-close');
        const qrSentBtn = document.getElementById('qr-sent-btn');
        const qrPassBtn = document.getElementById('qr-pass-btn');
        const qrFileInput = document.getElementById('qr-file-input');
        const qrPlaceholderSvg = document.getElementById('qr-placeholder-svg');
        const qrUploadedImg = document.getElementById('qr-uploaded-img');

        const qrMethodLabel = document.getElementById('qr-method-label');
        const qrMethodSub = document.getElementById('qr-method-sub');
        const qrAccountName = document.getElementById('qr-account-name');
        const qrAccountNumber = document.getElementById('qr-account-number');
        const copyAccountBtn = document.getElementById('copy-account-btn');

        let letterUnlocked = false;

        // Replace these mock account details with your actual payment info
        const paymentMethods = {
            gcash: {
                label: 'GCash InstaPay',
                sub: 'Scan to send aguinaldo via GCash',
                name: 'Ahron C.',
                number: '0917 000 0000'
            },
            maya: {
                label: 'Maya Wallet / Bank',
                sub: 'Scan to send aguinaldo via Maya',
                name: 'Ahron C.',
                number: '0918 000 0000'
            },
            gotyme: {
                label: 'GoTyme Bank',
                sub: 'Free transfer? Yes please, Ninong/Ninang!',
                name: 'Ahron C.',
                number: '0123 4567 8901'
            },
            bpi: {
                label: 'BPI InstaPay',
                sub: 'Scan to send aguinaldo via BPI',
                name: 'Ahron C.',
                number: '1234 5678 90'
            }
        };

        function toggleEnvelope(forceOpen = null) {
            const isOpen = forceOpen !== null ? forceOpen : !envelopeWrapper.classList.contains('open');
            envelopeWrapper.classList.toggle('open', isOpen);
            envelopeTrigger.setAttribute('aria-expanded', String(isOpen));
            envelopeHint.textContent = isOpen ? 'Tap to fold card' : 'Tap to open your greeting card';
            envelopeBadge.textContent = isOpen ? 'Close' : 'Open';
        }

        function openQrModal() {
            qrModal.classList.remove('hidden-modal');
            document.body.style.overflow = 'hidden';
        }

        function closeQrModal() {
            qrModal.classList.add('hidden-modal');
            document.body.style.overflow = '';
        }

        function launchGoldConfetti() {
            const colors = ['#D4AF72', '#F3E5AB', '#F9F5EE', '#B8924E'];
            const originX = window.innerWidth / 2;
            const originY = window.innerHeight / 2;

            for (let i = 0; i < 36; i++) {
                const piece = document.createElement('div');
                piece.className = 'confetti-piece';
                piece.style.backgroundColor = colors[i % colors.length];
                piece.style.left = `${originX}px`;
                piece.style.top = `${originY}px`;
                const angle = Math.random() * Math.PI * 2;
                const distance = 90 + Math.random() * 190;
                piece.style.setProperty('--tx', `${Math.cos(angle) * distance}px`);
                piece.style.setProperty('--ty', `${Math.sin(angle) * distance - 40}px`);
                piece.style.setProperty('--rot', `${Math.random() * 540 - 270}deg`);
                document.body.appendChild(piece);
                setTimeout(() => piece.remove(), 1650);
            }
        }

        function unlockAndOpenLetter(toastMessage, withConfetti = false) {
            letterUnlocked = true;
            closeQrModal();
            showToast(toastMessage);
            if (withConfetti) launchGoldConfetti();
            document.getElementById('message').scrollIntoView({ behavior: 'smooth', block: 'center' });
            setTimeout(() => toggleEnvelope(true), 280);
        }

        // Intercept envelope click: show QR modal first if not yet unlocked
        envelopeTrigger.addEventListener('click', () => {
            if (!letterUnlocked && !envelopeWrapper.classList.contains('open')) {
                openQrModal();
            } else {
                toggleEnvelope();
            }
        });

        openCardCta.addEventListener('click', () => {
            if (!letterUnlocked) {
                openQrModal();
            } else {
                document.getElementById('message').scrollIntoView({ behavior: 'smooth', block: 'center' });
                setTimeout(() => toggleEnvelope(true), 300);
            }
        });

        reopenQrBtn.addEventListener('click', openQrModal);
        qrModalClose.addEventListener('click', closeQrModal);

        qrModal.addEventListener('click', (e) => {
            if (e.target === qrModal) closeQrModal();
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !qrModal.classList.contains('hidden-modal')) {
                closeQrModal();
            }
        });

        qrSentBtn.addEventListener('click', () => {
            unlockAndOpenLetter('Salamat Ninong/Ninang! Pagpalain ka sana! ✨', true);
        });

        qrPassBtn.addEventListener('click', () => {
            unlockAndOpenLetter('No worries, libre naman ang friendship! 😊', false);
        });

        // Switch Payment Tabs
        document.querySelectorAll('.pay-tab').forEach(tab => {
            tab.addEventListener('click', () => {
                document.querySelectorAll('.pay-tab').forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                const data = paymentMethods[tab.dataset.method];
                qrMethodLabel.textContent = data.label;
                qrMethodSub.textContent = data.sub;
                qrAccountName.textContent = data.name;
                qrAccountNumber.textContent = data.number;
            });
        });

        // Copy Account Number
        copyAccountBtn.addEventListener('click', () => {
            const rawNumber = qrAccountNumber.textContent.replace(/\s+/g, '');
            const tempInput = document.createElement('input');
            tempInput.value = rawNumber;
            document.body.appendChild(tempInput);
            tempInput.select();
            try {
                document.execCommand('copy');
                showToast(`${qrMethodLabel.textContent} number copied!`);
            } catch (err) {
                showToast('Could not copy automatically.');
            }
            document.body.removeChild(tempInput);
        });

        // Local QR Image Preview Uploader
        qrFileInput.addEventListener('change', (e) => {
            const file = e.target.files && e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = (ev) => {
                qrUploadedImg.src = ev.target.result;
                qrUploadedImg.classList.remove('hidden');
                qrPlaceholderSvg.classList.add('hidden');
                showToast('QR preview updated!');
            };
            reader.readAsDataURL(file);
        });

        // ==========================================
        // 4. "Three Little Gifts" Flip Cards
        // ==========================================
        document.querySelectorAll('.gift-card').forEach(card => {
            const flip = () => card.classList.toggle('flipped');
            card.addEventListener('click', flip);
            card.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    flip();
                }
            });
        });

        // ==========================================
        // 5. "Draw a Holiday Wish" Generator
        // ==========================================
        const wishes = [
            "“May your days be light, your coffee always warm, and your heart quietly proud of how far you've come.”",
            "“In 2027, may you find the courage to chase what excites you and the peace to let go of what doesn't.”",
            "“Here's to healthy bodies, calm minds, full tables, and friends who feel like home.”",
            "“May every small step you take next year quietly lead to your biggest breakthroughs.”",
            "“Wishing you an abundance of slow Sundays, unexpected good news, and genuine belly laughs.”",
            "“May the warmth of this season stay with you long after the lights are packed away.”"
        ];

        const wishDisplay = document.getElementById('wish-display');
        const drawWishBtn = document.getElementById('draw-wish-btn');
        let currentWishIndex = 0;

        drawWishBtn.addEventListener('click', () => {
            let nextIndex;
            do {
                nextIndex = Math.floor(Math.random() * wishes.length);
            } while (nextIndex === currentWishIndex);
            currentWishIndex = nextIndex;

            wishDisplay.classList.add('wish-fade-out');
            setTimeout(() => {
                wishDisplay.textContent = wishes[currentWishIndex];
                wishDisplay.classList.remove('wish-fade-out');
            }, 340);
        });

        // ==========================================
        // 6. Copy Share Link + Toast Notification
        // ==========================================
        const copyLinkBtn = document.getElementById('copy-link-btn');
        const toast = document.getElementById('toast');
        let toastTimer = null;

        function showToast(message) {
            toast.textContent = message;
            toast.classList.remove('opacity-0', 'translate-y-3', 'pointer-events-none');
            clearTimeout(toastTimer);
            toastTimer = setTimeout(() => {
                toast.classList.add('opacity-0', 'translate-y-3', 'pointer-events-none');
            }, 2800);
        }

        copyLinkBtn.addEventListener('click', () => {
            const tempInput = document.createElement('input');
            tempInput.value = window.location.href;
            document.body.appendChild(tempInput);
            tempInput.select();
            try {
                document.execCommand('copy');
                showToast('Link copied — ready to share with friends!');
            } catch (err) {
                showToast('Could not copy automatically. Copy the URL from your browser.');
            }
            document.body.removeChild(tempInput);
        });

        // Initialize on Window Load
        window.onload = function () {
            resizeCanvas();
            createSnowflakes();
            drawSnow();
            updateFestiveStatus();
            setInterval(updateFestiveStatus, 1000);
        };