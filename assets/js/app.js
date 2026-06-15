(function () {
    'use strict';

    const DEMO_CODE = generateDemoCode();

    const otpInputs = Array.from(document.querySelectorAll('.otp-box input'));
    const verifyBtn = document.getElementById('verifyBtn');
    const resendBtn = document.getElementById('resendBtn');
    const successMerge = document.getElementById('successMerge');
    const mergeBoxes = document.getElementById('mergeBoxes');
    const successTick = document.getElementById('successTick');
    const errorTick = document.getElementById('errorTick');
    const successCard = document.getElementById('successCard');
    const redirectFill = document.getElementById('redirectFill');
    const footerDigits = document.getElementById('footerDigits');
    const otpInputsContainer = document.getElementById('otpInputs');
    const otpSection = document.getElementById('otpSection');

    let animationLocked = false;

    function generateDemoCode() {
        return String(Math.floor(100000 + Math.random() * 900000));
    }

    function buildFooterDigits() {
        footerDigits.innerHTML = '';
        DEMO_CODE.split('').forEach(function (digit, i) {
            const span = document.createElement('span');
            span.className = 'footer-digit';
            span.textContent = digit;
            span.dataset.index = i;
            footerDigits.appendChild(span);
        });
    }

    function syncFooterDigits() {
        const currentValue = otpInputs.map(function (inp) { return inp.value; }).join('');
        const footerItems = footerDigits.querySelectorAll('.footer-digit');
        footerItems.forEach(function (item, i) {
            if (currentValue[i] && currentValue[i] === DEMO_CODE[i]) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });
    }


    function resetInputs() {
        if (animationLocked) return;
        otpInputs.forEach(function (inp) {
            inp.value = '';
            inp.classList.remove('filled', 'success-green', 'error-red');
        });
        verifyBtn.disabled = true;
        syncFooterDigits();
        otpInputs[0].focus();
    }

    function getEnteredCode() {
        return otpInputs.map(function (inp) { return inp.value; }).join('');
    }

    function isComplete() {
        return otpInputs.every(function (inp) { return inp.value.length === 1; });
    }

    function handleInput(e) {
        if (animationLocked) return;
        const inp = e.target;
        const idx = otpInputs.indexOf(inp);
        const val = inp.value.replace(/[^0-9]/g, '');

        if (val.length > 1) {
            const chars = val.split('');
            chars.forEach(function (ch, offset) {
                if (otpInputs[idx + offset]) {
                    otpInputs[idx + offset].value = ch;
                    otpInputs[idx + offset].classList.add('filled');
                }
            });
            const nextIdx = Math.min(idx + chars.length, otpInputs.length - 1);
            otpInputs[nextIdx].focus();
        } else {
            inp.value = val;
            if (val) {
                inp.classList.add('filled');
                if (idx < otpInputs.length - 1) {
                    otpInputs[idx + 1].focus();
                }
            } else {
                inp.classList.remove('filled');
            }
        }

        verifyBtn.disabled = !isComplete();
        syncFooterDigits();
    }

    function handleKeydown(e) {
        if (animationLocked) return;
        const inp = e.target;
        const idx = otpInputs.indexOf(inp);

        if (e.key === 'Backspace') {
            if (inp.value) {
                inp.value = '';
                inp.classList.remove('filled', 'success-green', 'error-red');
            } else if (idx > 0) {
                otpInputs[idx - 1].focus();
                otpInputs[idx - 1].value = '';
                otpInputs[idx - 1].classList.remove('filled', 'success-green', 'error-red');
            }
            verifyBtn.disabled = !isComplete();
            syncFooterDigits();
        }

        if (e.key === 'ArrowLeft' && idx > 0) {
            otpInputs[idx - 1].focus();
        }

        if (e.key === 'ArrowRight' && idx < otpInputs.length - 1) {
            otpInputs[idx + 1].focus();
        }

        if (e.key === 'Enter' && isComplete()) {
            verifyBtn.click();
        }
    }

    function handlePaste(e) {
        if (animationLocked) return;
        e.preventDefault();
        const pasted = (e.clipboardData || window.clipboardData).getData('text').replace(/[^0-9]/g, '').slice(0, 6);
        pasted.split('').forEach(function (ch, i) {
            if (otpInputs[i]) {
                otpInputs[i].value = ch;
                otpInputs[i].classList.add('filled');
            }
        });
        const focusIdx = Math.min(pasted.length, otpInputs.length - 1);
        otpInputs[focusIdx].focus();
        verifyBtn.disabled = !isComplete();
        syncFooterDigits();
    }

    function getBoxPositionsRelativeToSection() {
        const sectionRect = otpSection.getBoundingClientRect();
        const boxes = document.querySelectorAll('.otp-box');
        const positions = [];
        boxes.forEach(function (box) {
            const rect = box.getBoundingClientRect();
            positions.push({
                left: rect.left - sectionRect.left,
                top: rect.top - sectionRect.top,
                width: rect.width,
                height: rect.height
            });
        });
        return positions;
    }

    function runSuccessAnimation() {
        animationLocked = true;

        const entered = getEnteredCode();
        const boxPositions = getBoxPositionsRelativeToSection();

        otpInputs.forEach(function (inp, i) {
            setTimeout(function () {
                inp.classList.add('success-green');
            }, i * 80);
        });

        setTimeout(function () {
            mergeBoxes.innerHTML = '';
            entered.split('').forEach(function (digit, i) {
                const item = document.createElement('div');
                item.className = 'merge-box-item';
                item.textContent = digit;
                item.style.left = boxPositions[i].left + 'px';
                item.style.top = boxPositions[i].top + 'px';
                item.style.width = boxPositions[i].width + 'px';
                item.style.height = boxPositions[i].height + 'px';
                item.style.opacity = '0';
                item.style.transform = 'scale(0.85)';
                item.style.transition = 'none';
                mergeBoxes.appendChild(item);
            });

            successMerge.style.opacity = '1';
            successMerge.classList.add('active');
            otpInputsContainer.style.opacity = '0';
            otpInputsContainer.style.transition = 'opacity 0.25s';

            const mergeItems = mergeBoxes.querySelectorAll('.merge-box-item');

            mergeItems.forEach(function (item, i) {
                setTimeout(function () {
                    item.style.transition = 'all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)';
                    item.style.opacity = '1';
                    item.style.transform = 'scale(1)';
                }, i * 55);
            });

            setTimeout(function () {
                const sectionMidX = otpSection.offsetWidth / 2;
                const sectionMidY = otpSection.offsetHeight / 2;

                mergeItems.forEach(function (item, i) {
                    const itemCenterX = boxPositions[i].left + boxPositions[i].width / 2;
                    const itemCenterY = boxPositions[i].top + boxPositions[i].height / 2;
                    const dx = sectionMidX - itemCenterX;
                    const dy = sectionMidY - itemCenterY;

                    item.style.transition = 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
                    item.style.transform = 'translate(' + dx + 'px, ' + dy + 'px) scale(0.5)';
                    item.style.opacity = '0.3';
                });

                setTimeout(function () {
                    mergeItems.forEach(function (item) {
                        item.style.opacity = '0';
                    });

                    successTick.style.transition = 'transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.25s ease';
                    successTick.style.opacity = '1';
                    successTick.style.transform = 'scale(1)';

                    setTimeout(function () {
                        showSuccessCard();
                    }, 900);
                }, 480);
            }, 550);
        }, 650);
    }

    function runErrorAnimation() {
        animationLocked = true;

        otpInputs.forEach(function (inp, i) {
            setTimeout(function () {
                inp.classList.add('error-red');
            }, i * 60);
        });

        setTimeout(function () {
            otpSection.classList.add('shake');
        }, 100);

        setTimeout(function () {
            otpSection.classList.remove('shake');
        }, 700);

        setTimeout(function () {
            otpInputsContainer.style.opacity = '0';
            otpInputsContainer.style.transition = 'opacity 0.25s';

            errorTick.style.transition = 'transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.25s ease';
            errorTick.style.opacity = '1';
            errorTick.style.transform = 'scale(1)';

            setTimeout(function () {
                errorTick.style.transition = 'transform 0.35s ease, opacity 0.35s ease';
                errorTick.style.opacity = '0';
                errorTick.style.transform = 'scale(0.7)';

                setTimeout(function () {
                    otpInputs.forEach(function (inp) {
                        inp.classList.remove('error-red', 'filled');
                        inp.value = '';
                    });
                    otpInputsContainer.style.opacity = '1';
                    verifyBtn.disabled = true;
                    syncFooterDigits();
                    animationLocked = false;
                    otpInputs[0].focus();
                }, 380);
            }, 1100);
        }, 480);
    }

    function showSuccessCard() {
        const authCard = document.getElementById('authCard');
        authCard.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
        authCard.style.opacity = '0';
        authCard.style.transform = 'scale(0.96) translateY(-8px)';

        setTimeout(function () {
            authCard.style.display = 'none';
            successCard.style.display = 'block';
            requestAnimationFrame(function () {
                requestAnimationFrame(function () {
                    successCard.classList.add('visible');
                    setTimeout(function () {
                        redirectFill.style.width = '100%';
                    }, 300);
                });
            });
        }, 380);
    }

    function handleVerify() {
        if (animationLocked) return;
        if (!isComplete()) return;
        if (getEnteredCode() === DEMO_CODE) {
            runSuccessAnimation();
        } else {
            runErrorAnimation();
        }
    }

    function handleResend() {
        if (animationLocked) return;
        resetInputs();
        resendBtn.disabled = true;
        setTimeout(function () {
            resendBtn.disabled = false;
        }, 5000);
    }

    otpInputs.forEach(function (inp) {
        inp.addEventListener('input', handleInput);
        inp.addEventListener('keydown', handleKeydown);
        inp.addEventListener('paste', handlePaste);
        inp.addEventListener('focus', function () {
            inp.select();
        });
    });

    verifyBtn.addEventListener('click', handleVerify);
    resendBtn.addEventListener('click', handleResend);

    buildFooterDigits();
    otpInputs[0].focus();
}());