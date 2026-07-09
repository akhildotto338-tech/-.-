(function () {
  "use strict";

  // ─── Config ───────────────────────────────────────────────────────────────
  const CONFIG = {
    p: "https://raw.githubusercontent.com/arafthosanafrat365-hue/Workers-Dev-/refs/heads/main/Cheker.text",
    r: "https://raw.githubusercontent.com/arafthosanafrat365-hue/Main.Text-/refs/heads/main/main.text",
    t: "https://raw.githubusercontent.com/arafthosanafrat365-hue/T--channel-/refs/heads/main/Channel.text",
    m: "https://raw.githubusercontent.com/arafthosanafrat365-hue/-3/refs/heads/main/%E0%A6%9F%E0%A6%BF%E0%A6%9F%E0%A6%BF.Text",
    s: "position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);" +
       "background:rgba(30,6,6,0.95);backdrop-filter:blur(12px);" +
       "-webkit-backdrop-filter:blur(12px);color:#fff;padding:30px 25px;" +
       "border-radius:16px;z-index:2147483647;" +
       'font-family:system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;' +
       "text-align:center;box-shadow:0 20px 50px rgba(0,0,0,0.6);" +
       "border:2px solid #ff4500;width:300px;box-sizing:border-box;" +
       "animation: vanz-darkglow 3s linear infinite;",
  };

  const FALLBACK_MUSIC_URL = "https://raw.githubusercontent.com/vanz-website/VanzBypass/main/music.mp3";
  let audioPlayer = null;

  (async function () {
    document.getElementById("vanz-auth-box")?.remove();
    document.getElementById("vanz-floating-credit")?.remove();

    const titleName    = "FT CLIENT";
    const telegramLink = "https://t.me/+Qjrl3DUTGVU2MWZl";

    // ── CSS Animations ───────────────────────────────────────────────────────
    const styleEl = document.createElement("style");
    styleEl.textContent = `
      @keyframes vanz-darkglow {
        0%   { box-shadow: 0 0 5px #ff4500, 0 0 10px #ff4500, inset 0 0 5px rgba(255,69,0,0.2);  border-color: #ff4500; }
        25%  { box-shadow: 0 0 15px #cc3300, 0 0 25px #ff4500, inset 0 0 10px rgba(255,69,0,0.4); border-color: #cc3300; }
        30%  { box-shadow: 0 0 8px #ff4500,  0 0 12px #ff4500, inset 0 0 6px rgba(255,69,0,0.3);  border-color: #ff4500; }
        35%  { box-shadow: 0 0 25px #ff6600, 0 0 40px #ff4500, inset 0 0 15px rgba(255,69,0,0.5); border-color: #ff6600; }
        70%  { box-shadow: 0 0 15px #cc3300, 0 0 25px #ff4500, inset 0 0 10px rgba(255,69,0,0.4); border-color: #cc3300; }
        73%  { box-shadow: 0 0 5px #ff4500,  0 0 10px #ff4500, inset 0 0 5px rgba(255,69,0,0.2);  border-color: #ff4500; }
        100% { box-shadow: 0 0 5px #ff4500,  0 0 10px #ff4500, inset 0 0 5px rgba(255,69,0,0.2);  border-color: #ff4500; }
      }
      @keyframes vanz-spin {
        0%   { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }
      @keyframes vanz-fire-spin {
        0%   { transform: translate(-50%, -50%) rotate(0deg); }
        100% { transform: translate(-50%, -50%) rotate(360deg); }
      }
      @keyframes vanz-rainbow-glow {
        0%   { color: #ff0000; text-shadow: 0 0 6px #ff0000; }
        16%  { color: #ff7f00; text-shadow: 0 0 6px #ff7f00; }
        33%  { color: #ffff00; text-shadow: 0 0 6px #ffff00; }
        50%  { color: #00ff00; text-shadow: 0 0 6px #00ff00; }
        66%  { color: #00ffff; text-shadow: 0 0 6px #00ffff; }
        83%  { color: #0000ff; text-shadow: 0 0 6px #0000ff; }
        100% { color: #8b00ff; text-shadow: 0 0 6px #8b00ff; }
      }
      /* রংধনু কাউন্টডাউন এনিমেশন — পিছনের আলো */
      @keyframes rainbow-aura {
        0%   { filter: drop-shadow(0 0 10px #ff0000); }
        14%  { filter: drop-shadow(0 0 10px #ff7f00); }
        28%  { filter: drop-shadow(0 0 10px #ffff00); }
        42%  { filter: drop-shadow(0 0 10px #00ff00); }
        57%  { filter: drop-shadow(0 0 10px #00ffff); }
        71%  { filter: drop-shadow(0 0 10px #0000ff); }
        85%  { filter: drop-shadow(0 0 10px #8b00ff); }
        100% { filter: drop-shadow(0 0 10px #ff0000); }
      }

      .vanz-clickable-credit {
        position: fixed; bottom: 14px; right: 20px;
        font-size: 18px; font-weight: bold;
        font-family: 'Courier New', Courier, monospace;
        letter-spacing: 1px; z-index: 2147483647;
        text-decoration: none; cursor: pointer;
        background: transparent; border: none; padding: 0; margin: 0;
        animation: vanz-rainbow-glow 3s linear infinite;
      }

      .vanz-mode-btn {
        width: 100%; border: 1px solid rgba(255,69,0,0.3);
        padding: 12px; border-radius: 8px; font-weight: 700;
        cursor: pointer; font-size: 14px; letter-spacing: 1.5px;
        margin-bottom: 12px; color: #fff;
        transition: all 0.3s ease; text-transform: uppercase;
        background: linear-gradient(90deg, rgba(255,69,0,0.15), rgba(255,100,0,0.25));
        box-shadow: 0 0 8px rgba(255,69,0,0.2);
      }
      .vanz-mode-btn:hover {
        background: #ff4500; color: #fff; box-shadow: 0 0 15px #ff4500;
      }
      /* Very Fast বাটন আলাদা — আরও উজ্জ্বল লাল */
      .vanz-btn-veryfast {
        background: linear-gradient(90deg, rgba(255,0,0,0.2), rgba(255,30,0,0.35));
        border-color: #ff2200; box-shadow: 0 0 12px rgba(255,0,0,0.3);
      }
      .vanz-btn-veryfast:hover {
        background: #ff2200; color: #fff; box-shadow: 0 0 20px #ff2200;
      }
    `;
    document.head.appendChild(styleEl);

    // ── Floating Credit ──────────────────────────────────────────────────────
    const creditLink     = document.createElement("a");
    creditLink.id        = "vanz-floating-credit";
    creditLink.className = "vanz-clickable-credit";
    creditLink.innerText = "FT CLIENT Official";
    creditLink.href      = "https://t.me/+Qjrl3DUTGVU2MWZl";
    creditLink.target    = "_blank";
    document.body.appendChild(creditLink);

    // ── Auth Box ─────────────────────────────────────────────────────────────
    const authBox         = document.createElement("div");
    authBox.id            = "vanz-auth-box";
    authBox.style.cssText = CONFIG.s;
    authBox.innerHTML     = `
      <button id="vanz-music-btn" style="
        position:absolute;top:15px;right:15px;
        background:rgba(255,255,255,0.05);border:1px solid rgba(255,69,0,0.3);
        color:#ff4444;border-radius:50%;width:32px;height:32px;
        cursor:pointer;font-size:14px;display:flex;align-items:center;
        justify-content:center;box-shadow:0 0 8px rgba(0,0,0,0.3);
        transition:all 0.3s ease;z-index:10;">🔇</button>

      <h3 style="margin:0 0 6px 0;color:#ff4500;font-size:20px;letter-spacing:1.5px;
                 font-weight:800;text-shadow:0 0 12px rgba(255,69,0,0.5);text-transform:uppercase;">
        ${titleName} Official
      </h3>
      <p style="margin:0 0 20px 0;color:#cc7755;font-size:11px;letter-spacing:2px;font-weight:600;">
        ENTER LICENSE KEY
      </p>

      <input type="text" id="vanz-key-input" placeholder="ENTER KEY HERE" style="
        width:100%;padding:12px;margin-bottom:16px;
        border:1px solid rgba(255,69,0,0.4);border-radius:8px;
        background:rgba(20,5,5,0.6);color:#fff;text-align:center;
        box-sizing:border-box;font-size:13px;font-weight:600;
        letter-spacing:1px;outline:none;transition:all 0.3s ease;
        box-shadow:inset 0 2px 4px rgba(0,0,0,0.5);">

      <button id="vanz-login-btn" style="
        width:100%;background:#ff4500;color:#fff;border:none;
        padding:12px;border-radius:8px;font-weight:700;cursor:pointer;
        font-size:14px;letter-spacing:0.5px;margin-bottom:12px;
        box-shadow:0 4px 12px rgba(255,69,0,0.3);transition:all 0.2s ease;">
        ACCESS
      </button>

      <button id="vanz-telegram-btn" style="
        width:100%;background:#229ED9;color:#fff;border:none;
        padding:12px;border-radius:8px;font-weight:700;cursor:pointer;
        font-size:14px;letter-spacing:0.5px;
        box-shadow:0 4px 12px rgba(34,158,217,0.25);">
        TELEGRAM
      </button>

      <div id="vanz-status" style="margin-top:16px;font-size:11px;font-weight:700;
                                   color:#cc7755;letter-spacing:1.5px;">
        © Copyright FT_CLIENT Official
      </div>
    `;
    document.body.appendChild(authBox);

    // ── Refs ─────────────────────────────────────────────────────────────────
    const musicBtn    = document.getElementById("vanz-music-btn");
    const keyInput    = document.getElementById("vanz-key-input");
    const loginBtn    = document.getElementById("vanz-login-btn");
    const telegramBtn = document.getElementById("vanz-telegram-btn");
    const statusEl    = document.getElementById("vanz-status");

    // ── Responsive ───────────────────────────────────────────────────────────
    setTimeout(() => {
      authBox.style.zIndex = "2147483647";
      if (window.innerWidth < 600) {
        authBox.style.width    = "90%";
        authBox.style.maxWidth = "300px";
      }
    }, 10);

    // ── Music Toggle ─────────────────────────────────────────────────────────
    let musicLoading = false;
    musicBtn.addEventListener("click", async () => {
      if (musicLoading) return;
      if (!audioPlayer) {
        musicLoading         = true;
        musicBtn.textContent = "⏳";
        let resolvedUrl      = FALLBACK_MUSIC_URL;
        try {
          const res      = await fetch(CONFIG.m + "?t=" + Date.now());
          const audioUrl = (await res.text()).trim();
          if (audioUrl && audioUrl.startsWith("http")) resolvedUrl = audioUrl;
        } catch (err) { /* fallback */ }
        audioPlayer      = new Audio(resolvedUrl);
        audioPlayer.loop = true;
        musicLoading     = false;
      }
      if (audioPlayer.paused) {
        audioPlayer.play()
          .then(() => {
            musicBtn.textContent       = "🔊";
            musicBtn.style.color       = "#ff4500";
            musicBtn.style.borderColor = "#ff4500";
            musicBtn.style.boxShadow   = "0 0 10px rgba(255,69,0,0.4)";
          })
          .catch(() => { musicBtn.textContent = "🔇"; });
      } else {
        audioPlayer.pause();
        musicBtn.textContent       = "🔇";
        musicBtn.style.color       = "#ff4444";
        musicBtn.style.borderColor = "rgba(255,69,0,0.3)";
        musicBtn.style.boxShadow   = "0 0 8px rgba(0,0,0,0.3)";
      }
    });

    // ── Input focus/blur ──────────────────────────────────────────────────────
    keyInput.addEventListener("focus", () => {
      keyInput.style.border    = "1px solid #ff4500";
      keyInput.style.boxShadow = "0 0 10px rgba(255,69,0,0.25), inset 0 2px 4px rgba(0,0,0,0.5)";
    });
    keyInput.addEventListener("blur", () => {
      keyInput.style.border    = "1px solid rgba(255,69,0,0.4)";
      keyInput.style.boxShadow = "inset 0 2px 4px rgba(0,0,0,0.5)";
    });

    // ── Telegram ──────────────────────────────────────────────────────────────
    telegramBtn.addEventListener("click", () => {
      if (telegramLink && telegramLink.startsWith("http")) window.open(telegramLink, "_blank");
    });

    // ── Redirect Function (with rainbow aura) ───────────────────────────────
    function runRedirect(countdownSeconds) {
      authBox.remove();

      const loadingOverlay = document.createElement("div");
      loadingOverlay.style.cssText = `
        position:fixed; top:0; left:0; width:100%; height:100%;
        background:rgba(20,4,4,0.85); backdrop-filter:blur(8px);
        -webkit-backdrop-filter:blur(8px); z-index:2147483647;
        display:flex; align-items:center; justify-content:center;
        font-family:system-ui,-apple-system,sans-serif;
      `;
      loadingOverlay.innerHTML = `
        <div style="text-align:center; background:rgba(30,6,6,0.95);
                    padding:35px 30px; border-radius:16px;
                    border:1px solid #ff4500; width:290px;
                    animation: vanz-darkglow 3s linear infinite;">
          <div style="width:45px; height:45px;
                      border:4px solid rgba(255,69,0,0.1);
                      border-top:4px solid #ff4500; border-radius:50%;
                      margin:0 auto 20px auto;
                      animation:vanz-spin 0.8s linear infinite;
                      box-shadow:0 0 15px rgba(255,69,0,0.2);"></div>
          <p id="vanz-check-text" style="color:#ff4500; font-size:15px;
             font-weight:700; margin:0; letter-spacing:1.5px;
             text-shadow:0 0 8px rgba(255,69,0,0.3);">CHECKING UPDATE...</p>
        </div>
      `;
      document.body.appendChild(loadingOverlay);

      setTimeout(async () => {
        let hasUpdate = false;
        try {
          const updateRes  = await fetch("https://ftf-scrip-loader.arafathosann355.workers.dev/");
          const updateText = await updateRes.text();
          if (updateText.includes("GitHub Updated")) hasUpdate = true;
        } catch { /* silent */ }

        const checkText = document.getElementById("vanz-check-text");
        checkText.innerHTML = hasUpdate
          ? "<span style='color:#ff4500;'>Link Updated Successfully! ✓</span>"
          : "<span style='color:#ff4444; text-shadow:0 0 8px rgba(255,68,68,0.3);'>No Update Available!</span>";

        setTimeout(async () => {
          loadingOverlay.remove();
          try {
            const redirectRes = await fetch(CONFIG.r + "?t=" + Date.now());
            const redirectUrl = (await redirectRes.text()).trim();
            if (!redirectUrl.startsWith("http")) return;

            const DASH_TOTAL       = 597;
            const countdownOverlay = document.createElement("div");
            countdownOverlay.style.cssText = `
              position:fixed; top:0; left:0; width:100%; height:100%;
              background:rgba(20,4,4,0.85); backdrop-filter:blur(2px);
              font-family:system-ui,-apple-system,sans-serif;
            `;
            countdownOverlay.innerHTML = `
              <div style="text-align:center;">
                <div style="position:relative; width:250px; height:250px;
                            margin:0 auto; display:flex; align-items:center;
                            justify-content:center;">

                  <!-- Rainbow Aura Layer — রংধনুর মতো ঝিকিমিকি -->
                  <div id="rainbow-aura" style="
                    position:absolute; top:50%; left:50%;
                    width:230px; height:230px; border-radius:50%;
                    animation: rainbow-aura 0.8s linear infinite;
                    z-index:1;"></div>

                  <!-- ফায়ার স্পিন লেয়ার -->
                  <div style="position:absolute; top:50%; left:50%;
                              width:214px; height:214px; border-radius:50%;
                              background:conic-gradient(transparent 0deg,#ff3300 90deg,#ff4500 180deg,#ff6600 270deg,transparent 360deg);
                              filter:blur(14px); opacity:0.85;
                              animation:vanz-fire-spin 1.5s linear infinite; z-index:2;"></div>
                  <div style="position:absolute; top:50%; left:50%;
                              width:206px; height:206px; border-radius:50%;
                              background:conic-gradient(transparent 0deg,#ff0055 60deg,#ff5500 120deg,#ffaa00 240deg,transparent 360deg);
                              filter:blur(6px); opacity:0.9;
                              animation:vanz-fire-spin 1s linear infinite reverse; z-index:3;"></div>

                  <svg width="240" height="240"
                       style="transform:rotate(-90deg); position:relative; z-index:4;">
                    <circle cx="120" cy="120" r="95"
                            fill="rgba(30,6,6,0.65)"
                            stroke="rgba(255,69,0,0.1)"
                            stroke-width="14"></circle>
                    <circle id="progress" cx="120" cy="120" r="95"
                            fill="none" stroke="#ff4500" stroke-width="14"
                            stroke-dasharray="${DASH_TOTAL}"
                            stroke-dashoffset="${DASH_TOTAL}"
                            stroke-linecap="round"
                            style="transition:stroke-dashoffset 1s linear;"></circle>
                  </svg>

                  <div id="countdown-text" style="
                    position:absolute; top:50%; left:50%;
                    transform:translate(-50%,-50%);
                    font-size:54px; font-weight:900; color:#fff;
                    text-shadow:0 0 20px #ff4500, 0 0 30px rgba(255,69,0,0.3);
                    z-index:5;">${countdownSeconds}</div>
                </div>

                <p style="margin-top:30px; color:#ff4500; font-size:16px;
                           font-weight:700; letter-spacing:3px;
                           text-shadow:0 0 12px rgba(255,69,0,0.4);
                           position:relative; z-index:5;">REDIRECTING...</p>
              </div>
            `;
            document.body.appendChild(countdownOverlay);

            let remaining        = countdownSeconds;
            const progressCircle = countdownOverlay.querySelector("#progress");
            const countdownText  = countdownOverlay.querySelector("#countdown-text");

            const timer = setInterval(() => {
              remaining--;
              countdownText.textContent             = remaining;
              progressCircle.style.strokeDashoffset = DASH_TOTAL * (remaining / countdownSeconds);
              if (remaining <= 0) {
                clearInterval(timer);
                if (audioPlayer) { audioPlayer.pause(); audioPlayer = null; }
                countdownOverlay.remove();
                window.location.replace(redirectUrl);
              }
            }, 1000);

          } catch { alert("REDIRECT ERROR!"); }
        }, 1500);
      }, 5000);
    }

    // ── Login Click ──────────────────────────────────────────────────────────
    loginBtn.addEventListener("click", async () => {
      const inputKey = keyInput.value.trim();
      if (!inputKey) {
        statusEl.innerHTML = "<span style='color:#ff4444;'>PLEASE INPUT KEY!</span>";
        return;
      }

      statusEl.innerHTML = "<span style='color:#ff4500;'>VERIFYING...</span>";
      loginBtn.disabled = true;

      try {
        const response = await fetch(CONFIG.p + "?t=" + Date.now());
        if (!response.ok) throw new Error("Fetch failed");
        const remoteContent = await response.text();
        const validKeys = remoteContent.split(/\r?\n|,/).map(k => k.trim()).filter(k => k.length > 0);
        const isValid = validKeys.some(k => k.toLowerCase() === inputKey.toLowerCase());

        if (isValid) {
          statusEl.innerHTML = "<span style='color:#ff4500;'>ACCESS GRANTED ✓</span>";
          telegramBtn.disabled = true;

          setTimeout(() => {
            authBox.innerHTML = `
              <h3 style="margin:0 0 8px 0;color:#ff4500;font-size:18px;letter-spacing:1px;
                         font-weight:800;text-shadow:0 0 12px rgba(255,69,0,0.5);">
               BYPASS MODE VIP
              </h3>
              <p style="margin:0 0 22px 0;color:#cc7755;font-size:10px;letter-spacing:1.5px;font-weight:600;">
                CHOOSE SECURITY BYPASS METHOD
              </p>

              <!-- 4টি অপশন: Very Fast + Fast + Secure + Safe -->
              <button id="vanz-btn-veryfast" class="vanz-mode-btn vanz-btn-veryfast">VERY FAST (20s)</button>
              <button id="vanz-btn-fast"     class="vanz-mode-btn">FAST MODE (30s)</button>
              <button id="vanz-btn-secure"   class="vanz-mode-btn">SECURE MODE (45s)</button>
              <button id="vanz-btn-safe"     class="vanz-mode-btn">SAFE MODE (60s)</button>
            `;
            document.getElementById("vanz-btn-veryfast").addEventListener("click", () => runRedirect(20));
            document.getElementById("vanz-btn-fast")    .addEventListener("click", () => runRedirect(30));
            document.getElementById("vanz-btn-secure")  .addEventListener("click", () => runRedirect(45));
            document.getElementById("vanz-btn-safe")    .addEventListener("click", () => runRedirect(60));
          }, 800);

        } else {
          statusEl.innerHTML = "<span style='color:#ff4444;'>INVALID KEY!</span>";
          loginBtn.disabled = false;
        }

      } catch (err) {
        statusEl.innerHTML = "<span style='color:#ff4444;'>CONNECTION ERROR!</span>";
        loginBtn.disabled = false;
      }
    });

  })();
})();
