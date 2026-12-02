/* =========================================================
   Pranay & Nikita — Pure 9:16 Video + Details Below
   ========================================================= */

(() => {
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('show');
    }, 2500);
  }

  // 1. Pure 9:16 Video + Song Autoplay
  const video = document.getElementById('invite-video');
  if (video) {
    let justUnmutedByGesture = false;

    function unlockAudioOnGesture() {
      if (!video.muted) return;
      video.muted = false;
      video.volume = 1;
      justUnmutedByGesture = true;
      setTimeout(() => {
        justUnmutedByGesture = false;
      }, 150);
      if (video.paused) video.play().catch(() => {});
      removeGestureListeners();
    }

    const gestureEvents = ['pointerdown', 'touchstart', 'keydown', 'click'];
    function removeGestureListeners() {
      gestureEvents.forEach((evt) =>
        document.removeEventListener(evt, unlockAudioOnGesture, true)
      );
    }

    // Attempt immediate unmuted autoplay (plays song right away where browser permits)
    video.muted = false;
    video.volume = 1;
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Browser blocked unmuted autoplay before first interaction: start muted video & unmute on any interaction anywhere
        video.muted = true;
        video.play().catch(() => {});
        gestureEvents.forEach((evt) =>
          document.addEventListener(evt, unlockAudioOnGesture, { capture: true, passive: true })
        );
      });
    }

    // Clicking the video toggles play/pause once audio is active
    video.addEventListener('click', () => {
      if (justUnmutedByGesture) return;
      if (video.muted) {
        unlockAudioOnGesture();
        return;
      }
      if (video.paused) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
  }

  // 2. Live Countdown to 27 December 2026 (7:00 PM IST)
  const targetDate = new Date('2026-12-27T19:00:00+05:30').getTime();
  const elDays = document.getElementById('cd-days');
  const elHours = document.getElementById('cd-hours');
  const elMins = document.getElementById('cd-mins');
  const elSecs = document.getElementById('cd-secs');

  function updateCountdown() {
    const diff = targetDate - Date.now();
    if (diff <= 0) {
      if (elDays) elDays.textContent = '00';
      if (elHours) elHours.textContent = '00';
      if (elMins) elMins.textContent = '00';
      if (elSecs) elSecs.textContent = '00';
      return;
    }
    if (elDays) elDays.textContent = String(Math.floor(diff / 86400000)).padStart(2, '0');
    if (elHours) elHours.textContent = String(Math.floor((diff / 3600000) % 24)).padStart(2, '0');
    if (elMins) elMins.textContent = String(Math.floor((diff / 60000) % 60)).padStart(2, '0');
    if (elSecs) elSecs.textContent = String(Math.floor((diff / 1000) % 60)).padStart(2, '0');
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);

  // 3. Save to Calendar (.ics)
  document.getElementById('add-calendar-btn')?.addEventListener('click', () => {
    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Pranay & Nikita//Wedding Reception//EN',
      'BEGIN:VEVENT',
      'UID:pranay-nikita-reception-20261227@wedding',
      'DTSTAMP:20261202T143000Z',
      'DTSTART:20261227T133000Z',
      'DTEND:20261227T180000Z',
      'SUMMARY:Wedding Reception of Pranay & Nikita',
      'DESCRIPTION:Save the Date for the Wedding Reception of Pranay & Nikita. Contact: 7757984666',
      'LOCATION:Royal Weddings, Beside Mohammad Ali Petrol Pump, N.H. No. 7, Kamptee Road, Nagpur - 441002',
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Pranay-Nikita-Wedding-Reception.ics';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast('Calendar invite downloaded!');
  });

  // 4. Copy Address & Phone
  async function copyText(text, successMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMsg);
    } catch {
      showToast(text);
    }
  }

  document.getElementById('copy-address-btn')?.addEventListener('click', () => {
    copyText(
      'Royal Weddings, Beside Mohammad Ali Petrol Pump, N.H. No. 7, Kamptee Road, Nagpur - 441002',
      'Venue address copied!'
    );
  });

  document.getElementById('copy-phone-btn')?.addEventListener('click', () => {
    copyText('7757984666', 'Phone number 7757984666 copied!');
  });
})();
