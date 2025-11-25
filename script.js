document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Logic (Full-screen overlay)
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const closeMobileMenuButton = document.getElementById('close-mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');

    const openMobileMenu = () => {
        if (!mobileMenu) return;
        mobileMenu.classList.remove('hidden');
        document.body.classList.add('overflow-hidden');
    };

    const closeMobileMenu = () => {
        if (!mobileMenu) return;
        mobileMenu.classList.add('hidden');
        if (!document.getElementById('player-drawer') || document.getElementById('player-drawer').classList.contains('hidden')) {
            document.body.classList.remove('overflow-hidden');
        }
    };

    if (mobileMenuButton) mobileMenuButton.addEventListener('click', openMobileMenu);
    if (closeMobileMenuButton) closeMobileMenuButton.addEventListener('click', closeMobileMenu);
    
    // Squad Drawer Logic (Legacy - kept for index.html compatibility)
    const openDrawerButtons = document.querySelectorAll('.open-squad-drawer');
    const closeDrawerButton = document.getElementById('close-squad-drawer-button');
    const squadDrawer = document.getElementById('squad-drawer');
    const squadDrawerPanel = document.getElementById('squad-drawer-panel');
    const squadDrawerHandle = document.getElementById('squad-drawer-handle');

    const openDrawer = (e) => {
        e.preventDefault();
        if (squadDrawer && squadDrawerPanel) {
            squadDrawer.classList.remove('hidden');
            document.body.classList.add('overflow-hidden');
            requestAnimationFrame(() => {
                squadDrawerPanel.classList.remove('translate-y-full');
            });
            if (!mobileMenu.classList.contains('hidden')) {
                closeMobileMenu();
            }
        }
    };

    const closeDrawer = () => {
        if (squadDrawer && squadDrawerPanel) {
            squadDrawerPanel.classList.add('translate-y-full');
            const onTransitionEnd = () => {
                squadDrawer.classList.add('hidden');
                if (mobileMenu.classList.contains('hidden')) {
                    document.body.classList.remove('overflow-hidden');
                }
                squadDrawerPanel.removeEventListener('transitionend', onTransitionEnd);
            };
            squadDrawerPanel.addEventListener('transitionend', onTransitionEnd);
        }
    };

    if (openDrawerButtons.length > 0) {
        openDrawerButtons.forEach(button => button.addEventListener('click', openDrawer));
    }
    if (closeDrawerButton) closeDrawerButton.addEventListener('click', closeDrawer);

    if (squadDrawer) {
        squadDrawer.addEventListener('click', (event) => {
            if (event.target === squadDrawer) {
                closeDrawer();
            }
        });
    }

    // Swipe down to close drawer
    let startY = 0;
    let currentY = 0;
    let isDragging = false;

    const dragStart = (e) => {
        isDragging = true;
        startY = e.type === 'touchstart' ? e.touches[0].clientY : e.clientY;
        squadDrawerPanel.style.transition = 'none';
    };

    const dragMove = (e) => {
        if (!isDragging) return;
        currentY = e.type === 'touchmove' ? e.touches[0].clientY : e.clientY;
        const diff = currentY - startY;
        if (diff > 0) { // Only allow dragging down
            squadDrawerPanel.style.transform = `translateY(${diff}px)`;
        }
    };

    const dragEnd = (e) => {
        if (!isDragging) return;
        isDragging = false;
        squadDrawerPanel.style.transition = 'transform 0.3s ease-in-out';
        const diff = currentY - startY;

        if (diff > 100) { // If dragged more than 100px down, close it
            closeDrawer();
        } else { // Otherwise, snap back to original position
            squadDrawerPanel.style.transform = 'translateY(0)';
        }
         setTimeout(() => {
            squadDrawerPanel.style.transform = '';
        }, 300);
    };

    if (squadDrawerHandle) squadDrawerHandle.addEventListener('mousedown', dragStart);
    if (squadDrawerPanel) squadDrawerPanel.addEventListener('touchstart', dragStart, { passive: true });

    document.addEventListener('mousemove', dragMove);
    document.addEventListener('touchmove', dragMove, { passive: true });
    
    document.addEventListener('mouseup', dragEnd);
    document.addEventListener('touchend', dragEnd);

    // Last Match Video Logic
    const videoContainer = document.getElementById('video-player-container');
    const fallbackMessage = document.getElementById('video-fallback');
    const videoSrc = videoContainer.getAttribute('data-video-src');

    if (videoSrc && videoSrc.trim() !== '') {
        // If there is a video source, hide the fallback and create the iframe
        fallbackMessage.style.display = 'none';
        
        const iframe = document.createElement('iframe');
        iframe.setAttribute('src', videoSrc);
        iframe.setAttribute('frameborder', '0');
        iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share');
        iframe.setAttribute('allowfullscreen', '');
        iframe.classList.add('absolute', 'top-0', 'left-0', 'w-full', 'h-full');
        
        videoContainer.appendChild(iframe);
    } else {
        // If there's no video source, the fallback message is already visible by default
        fallbackMessage.style.display = 'flex'; // Ensure it's flex
    }

    // Feather Icons
    if (typeof feather !== 'undefined') {
        feather.replace();
    }

    // Ensure sponsor-track animations never pause on interactions
    const sponsorTracks = document.querySelectorAll('.sponsor-track');
    sponsorTracks.forEach(track => {
        const ensureRunning = () => {
            track.style.animationPlayState = 'running';
            track.style.webkitAnimationPlayState = 'running';
        };
        // Call once on load
        ensureRunning();
        // Re-assert running on common interaction events to prevent accidental pause
        ['mouseenter', 'mouseleave', 'pointerenter', 'pointerleave', 'touchstart', 'touchend', 'focusin', 'focusout'].forEach(ev => {
            track.addEventListener(ev, ensureRunning, { passive: true });
        });
    });

    // Player Drawer (Category page)
    const playerCards = document.querySelectorAll('[data-player-card]');
    const playerDrawer = document.getElementById('player-drawer');
    const playerDrawerPanel = document.getElementById('player-drawer-panel');
    const closePlayerDrawerButton = document.getElementById('close-player-drawer-button');
    const playerNameEl = document.getElementById('player-name');
    const playerIdEl = document.getElementById('player-id');
    const playerPositionEl = document.getElementById('player-position');

    const openPlayerDrawer = (name, pid, pos) => {
        if (!playerDrawer || !playerDrawerPanel) return;
        playerNameEl.textContent = name;
        playerIdEl.textContent = pid;
        playerPositionEl.textContent = pos;
        playerDrawer.classList.remove('hidden');
        document.body.classList.add('overflow-hidden');
        requestAnimationFrame(() => {
            playerDrawerPanel.classList.remove('translate-y-full');
        });
    };

    const closePlayerDrawer = () => {
        if (!playerDrawer || !playerDrawerPanel) return;
        playerDrawerPanel.classList.add('translate-y-full');
        const onEnd = () => {
            playerDrawer.classList.add('hidden');
            if (!mobileMenu || mobileMenu.classList.contains('hidden')) {
                document.body.classList.remove('overflow-hidden');
            }
            playerDrawerPanel.removeEventListener('transitionend', onEnd);
        };
        playerDrawerPanel.addEventListener('transitionend', onEnd);
    };

    playerCards.forEach(card => {
        card.addEventListener('click', () => {
            const name = card.getAttribute('data-player-name') || 'Jogador';
            const pid = card.getAttribute('data-player-id') || '#00bkn00';
            const pos = card.getAttribute('data-player-position') || 'GK/VL/PV';
            openPlayerDrawer(name, pid, pos);
        });
    });

    if (closePlayerDrawerButton) closePlayerDrawerButton.addEventListener('click', closePlayerDrawer);
    if (playerDrawer) {
        playerDrawer.addEventListener('click', (e) => {
            if (e.target === playerDrawer) closePlayerDrawer();
        });
    }
});