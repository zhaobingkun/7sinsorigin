(function () {
  var GA_ID = 'G-CP46SFNL6W';
  var privacyStorageKey = '7so_privacy_choice_v1';
  var analyticsLoaded = false;

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () {
    window.dataLayer.push(arguments);
  };
  window.gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'denied',
    wait_for_update: 500
  });

  function loadAnalytics() {
    if (analyticsLoaded || !GA_ID || !document.head) {
      return;
    }
    analyticsLoaded = true;
    window.gtag('js', new Date());
    window.gtag('config', GA_ID, { anonymize_ip: true });

    var gaScript = document.createElement('script');
    gaScript.async = true;
    gaScript.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA_ID);
    document.head.appendChild(gaScript);
  }

  function readStorage(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (error) {
      return null;
    }
  }

  function saveStorage(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (error) {
      // Continue cleanly when storage is unavailable.
    }
  }

  function applyPrivacyChoice(choice) {
    var granted = choice === 'accepted';
    window['ga-disable-' + GA_ID] = !granted;
    window.gtag('consent', 'update', {
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      analytics_storage: granted ? 'granted' : 'denied'
    });
    if (granted) loadAnalytics();
  }

  var isChinese = (document.documentElement.lang || '').toLowerCase().indexOf('zh') === 0;
  var privacyCopy = isChinese ? {
    title: '分析与隐私偏好',
    body: '本站仅在你明确允许后加载 Google Analytics 用于改进攻略体验（此设置仅控制网站统计分析，必要存储用于记住你的选择）。',
    accept: '允许统计分析',
    reject: '仅保留必要功能',
    policy: '隐私政策'
  } : {
    title: 'Analytics & privacy preferences',
    body: 'We load Google Analytics only if you opt in to help us improve our guides. Essential storage remembers your choice; this setting manages analytics only.',
    accept: 'Allow analytics',
    reject: 'Essential only',
    policy: 'Privacy policy'
  };

  var privacyPanel = document.createElement('section');
  privacyPanel.className = 'privacy-panel';
  privacyPanel.hidden = true;
  privacyPanel.setAttribute('role', 'region');
  privacyPanel.setAttribute('aria-labelledby', 'privacy-panel-title');
  privacyPanel.innerHTML = '<div class="privacy-panel-inner">' +
    '<div><h2 id="privacy-panel-title">' + privacyCopy.title + '</h2><p>' + privacyCopy.body + '</p></div>' +
    '<div class="privacy-panel-actions"><button class="btn" type="button" data-privacy-accept>' + privacyCopy.accept + '</button>' +
    '<button class="btn btn-secondary" type="button" data-privacy-reject>' + privacyCopy.reject + '</button>' +
    '<a href="' + (isChinese ? '/zh/privacy/' : '/privacy/') + '">' + privacyCopy.policy + '</a></div></div>';
  document.body.appendChild(privacyPanel);

  function openPrivacyPanel() {
    privacyPanel.hidden = false;
  }

  function closePrivacyPanel() {
    privacyPanel.hidden = true;
  }

  privacyPanel.querySelector('[data-privacy-accept]').addEventListener('click', function () {
    saveStorage(privacyStorageKey, 'accepted');
    applyPrivacyChoice('accepted');
    closePrivacyPanel();
  });

  privacyPanel.querySelector('[data-privacy-reject]').addEventListener('click', function () {
    saveStorage(privacyStorageKey, 'rejected');
    applyPrivacyChoice('rejected');
    closePrivacyPanel();
  });

  document.querySelectorAll('[data-privacy-settings]').forEach(function (button) {
    button.addEventListener('click', function () {
      openPrivacyPanel();
      var firstButton = privacyPanel.querySelector('[data-privacy-accept]');
      if (firstButton) firstButton.focus();
    });
  });

  var savedPrivacyChoice = readStorage(privacyStorageKey);
  if (savedPrivacyChoice === 'accepted' || savedPrivacyChoice === 'rejected') {
    applyPrivacyChoice(savedPrivacyChoice);
  } else {
    openPrivacyPanel();
  }

  var yearEl = document.querySelector('[data-year]');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  var menuBtn = document.querySelector('[data-menu-btn]');
  var nav = document.querySelector('.nav');
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function () {
      nav.classList.toggle('open');
    });
  }

  var revealNodes = document.querySelectorAll('[data-reveal]');
  if (revealNodes.length) {
    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.15, rootMargin: '0px 0px -30px 0px' });

      revealNodes.forEach(function (node) {
        observer.observe(node);
      });
    } else {
      revealNodes.forEach(function (node) {
        node.classList.add('is-visible');
      });
    }
  }

  var liteFrames = document.querySelectorAll('.video-frame-lite[data-youtube-id]');
  liteFrames.forEach(function (frame) {
    var btn = frame.querySelector('.video-load-btn');
    if (!btn) return;
    btn.addEventListener('click', function () {
      if (frame.dataset.loaded === '1') return;
      var videoId = frame.dataset.youtubeId;
      var title = frame.dataset.youtubeTitle || 'YouTube video';
      if (!videoId) return;

      var iframe = document.createElement('iframe');
      iframe.src = 'https://www.youtube-nocookie.com/embed/' + videoId + '?autoplay=1&rel=0';
      iframe.title = title;
      iframe.loading = 'lazy';
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      iframe.referrerPolicy = 'strict-origin-when-cross-origin';
      iframe.allowFullscreen = true;

      frame.innerHTML = '';
      frame.appendChild(iframe);
      frame.dataset.loaded = '1';
    });
  });

  // 1. Copy coupon code buttons
  document.querySelectorAll('[data-copy-code]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var code = btn.getAttribute('data-copy-code') || '';
      if (!code) return;
      var original = btn.textContent;
      function markCopied() {
        btn.textContent = isChinese ? '已复制' : 'Copied!';
        btn.classList.add('is-copied');
        window.setTimeout(function () {
          btn.textContent = original;
          btn.classList.remove('is-copied');
        }, 1600);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(code).then(markCopied, function () {});
      } else {
        var area = document.createElement('textarea');
        area.value = code;
        area.style.position = 'fixed';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.select();
        try { document.execCommand('copy'); markCopied(); } catch (e) {}
        document.body.removeChild(area);
      }
    });
  });

  // 2. Local timezone & countdown helper
  try {
    var tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    document.querySelectorAll('[data-user-tz]').forEach(function (el) {
      if (tz) el.textContent = tz;
    });
    var fmt = new Intl.DateTimeFormat(isChinese ? 'zh-CN' : 'en-US', {
      month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false
    });
    var nowMs = Date.now();
    document.querySelectorAll('[data-local-time]').forEach(function (el) {
      var iso = el.getAttribute('data-local-time');
      var dt = new Date(iso);
      if (isNaN(dt.getTime())) return;
      var formatted = fmt.format(dt);
      if (el.getAttribute('data-countdown') === 'true') {
        var diffMs = dt.getTime() - nowMs;
        if (diffMs > 0) {
          var days = Math.floor(diffMs / 86400000);
          var hours = Math.floor((diffMs % 86400000) / 3600000);
          var suffix = isChinese
            ? '（剩余 ' + days + ' 天 ' + hours + ' 小时）'
            : ' (' + days + 'd ' + hours + 'h left)';
          el.textContent = formatted + suffix;
        } else {
          el.textContent = formatted + (isChinese ? '（已过窗口）' : ' (window passed)');
        }
      } else {
        el.textContent = formatted;
      }
    });
  } catch (error) {
    // Keep static UTC strings visible on older environments.
  }

  // 3. Interactive daily/weekly checklists persisted in localStorage
  document.querySelectorAll('[data-checklist-group]').forEach(function (list) {
    var group = list.getAttribute('data-checklist-group');
    var key = '7so_check_' + group;
    var state = {};
    try {
      state = JSON.parse(readStorage(key) || '{}') || {};
    } catch (e) {
      state = {};
    }
    list.querySelectorAll('input[type="checkbox"][data-check-item]').forEach(function (box) {
      var itemId = box.getAttribute('data-check-item');
      if (state[itemId]) {
        box.checked = true;
        box.closest('li') && box.closest('li').classList.add('is-done');
      }
      box.addEventListener('change', function () {
        state[itemId] = box.checked;
        if (box.closest('li')) {
          box.closest('li').classList.toggle('is-done', box.checked);
        }
        saveStorage(key, JSON.stringify(state));
      });
    });
  });

  document.querySelectorAll('[data-checklist-reset]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var group = btn.getAttribute('data-checklist-reset');
      var list = document.querySelector('[data-checklist-group="' + group + '"]');
      if (!list) return;
      saveStorage('7so_check_' + group, '{}');
      list.querySelectorAll('input[type="checkbox"][data-check-item]').forEach(function (box) {
        box.checked = false;
        box.closest('li') && box.closest('li').classList.remove('is-done');
      });
    });
  });

  // 4. Interactive Hero Pick Up Pull Budget Calculator
  document.querySelectorAll('[data-pull-calculator]').forEach(function (box) {
    var pityInput = box.querySelector('[data-calc-pity]');
    var guarInput = box.querySelector('[data-calc-guaranteed]');
    var bonusInput = box.querySelector('[data-calc-bonus]');
    var claimedInput = box.querySelector('[data-calc-claimed]');
    var ticketsInput = box.querySelector('[data-calc-tickets]');

    var budgetOut = box.querySelector('[data-calc-budget]');
    var ssrOut = box.querySelector('[data-calc-ssr-route]');
    var bonusOut = box.querySelector('[data-calc-bonus-route]');
    var gapOut = box.querySelector('[data-calc-gap]');
    var adviceOut = box.querySelector('[data-calc-advice]');

    if (!pityInput || !guarInput || !bonusInput || !claimedInput || !ticketsInput) return;

    function clampInt(val, min, max) {
      var n = parseInt(val, 10);
      if (isNaN(n)) n = min;
      return Math.max(min, Math.min(max, n));
    }

    function updateCalc() {
      var p = clampInt(pityInput.value, 0, 79);
      var b = clampInt(bonusInput.value, 0, 119);
      var tickets = clampInt(ticketsInput.value, 0, 9999);
      var guaranteed = guarInput.value === 'yes';
      var claimed = claimedInput.value === 'yes';

      bonusInput.disabled = claimed;

      var ssrRoute = guaranteed ? (80 - p) : (160 - p);
      var bonusRoute = claimed ? null : (120 - b);
      var worstCase = bonusRoute === null ? ssrRoute : Math.min(ssrRoute, bonusRoute);
      var diff = tickets - worstCase;

      if (isChinese) {
        budgetOut.textContent = '最多还需 ' + worstCase + ' 抽';
        ssrOut.textContent = ssrRoute + ' 抽' + (guaranteed ? '（含必 UP）' : '（最坏歪一次）');
        bonusOut.textContent = bonusRoute === null ? '已领取（不计入）' : (bonusRoute + ' 抽');
        if (diff >= 0) {
          gapOut.textContent = '足够保底，预计至少剩余 ' + diff + ' 抽';
          adviceOut.textContent = '当前抽卡券足以在 12 月 9 日关池前稳妥拿下下一只 UP 角色。拿到目标后请按计划停止。';
        } else {
          gapOut.textContent = '还差 ' + Math.abs(diff) + ' 抽';
          adviceOut.textContent = '当前抽卡券不足以稳妥保底下一只 UP；除非你能从 2.4 活动或兑换补齐缺口，否则建议先存券。';
        }
      } else {
        budgetOut.textContent = worstCase + ' additional draws needed';
        ssrOut.textContent = ssrRoute + ' draws' + (guaranteed ? ' (featured guaranteed)' : ' (two-SSR worst case)');
        bonusOut.textContent = bonusRoute === null ? 'Already claimed' : (bonusRoute + ' draws');
        if (diff >= 0) {
          gapOut.textContent = 'Covered (' + diff + ' tickets left at worst case)';
          adviceOut.textContent = 'Your available Hero Pick Up tickets cover the conservative worst-case route before December 9. Stop once your copy target is met.';
        } else {
          gapOut.textContent = Math.abs(diff) + ' draws short';
          adviceOut.textContent = 'Your current tickets cannot guarantee the next featured copy before December 9. Treat pulling as a capped attempt or save for Version 2.5.';
        }
      }
    }

    [pityInput, guarInput, bonusInput, claimedInput, ticketsInput].forEach(function (el) {
      el.addEventListener('input', updateCalc);
      el.addEventListener('change', updateCalc);
    });
    updateCalc();
  });
})();
