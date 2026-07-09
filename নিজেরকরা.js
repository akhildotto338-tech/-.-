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
