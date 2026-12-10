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
          adviceOut.textContent = '当前抽卡券足以在当前卡池关闭前稳妥拿下下一只 UP 角色（请先以游戏内 Rate Info 核对保底与 120 抽奖励规则）。';
        } else {
          gapOut.textContent = '还差 ' + Math.abs(diff) + ' 抽';
          adviceOut.textContent = '当前抽卡券不足以稳妥保底下一只 UP；除非你能从当期活动或兑换补齐缺口，否则建议先存券等待目标池。';
        }
      } else {
        budgetOut.textContent = worstCase + ' additional draws needed';
        ssrOut.textContent = ssrRoute + ' draws' + (guaranteed ? ' (featured guaranteed)' : ' (two-SSR worst case)');
        bonusOut.textContent = bonusRoute === null ? 'Already claimed' : (bonusRoute + ' draws');
        if (diff >= 0) {
          gapOut.textContent = 'Covered (' + diff + ' tickets left at worst case)';
          adviceOut.textContent = 'Your available Hero Pick Up tickets cover the conservative worst-case route on a standard 80/120 banner. Confirm live Rate Info in-game and stop once your copy target is met.';
        } else {
          gapOut.textContent = Math.abs(diff) + ' draws short';
          adviceOut.textContent = 'Your current tickets cannot guarantee the next featured copy under the 80/120 model. Treat pulling as a capped attempt or save for a future banner.';
        }
      }
    }

    [pityInput, guarInput, bonusInput, claimedInput, ticketsInput].forEach(function (el) {
      el.addEventListener('input', updateCalc);
      el.addEventListener('change', updateCalc);
    });
    updateCalc();
  });

  // 5. World Level 5 Massive Corruption Frenzy Scheduler (9 weekly 3h UTC windows)
  document.querySelectorAll('[data-wl5-scheduler]').forEach(function (box) {
    var rows = box.querySelectorAll('[data-wl5-rows] tr[data-utc-day]');
    var statusEl = box.querySelector('[data-wl5-status]');
    var nextLabelEl = box.querySelector('[data-wl5-next-label]');
    var cdEl = box.querySelector('[data-wl5-countdown]');
    var detailEl = box.querySelector('[data-wl5-next-detail]');
    if (!rows.length) return;

    var slotFmt = new Intl.DateTimeFormat(isChinese ? 'zh-CN' : 'en-US', {
      weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false
    });
    var endFmt = new Intl.DateTimeFormat(isChinese ? 'zh-CN' : 'en-US', {
      hour: '2-digit', minute: '2-digit', hour12: false
    });

    function buildSlots(now) {
      var nowUtcDay = now.getUTCDay();
      var startOfWeekUtc = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() - nowUtcDay, 0, 0, 0);
      var results = [];
      rows.forEach(function (tr) {
        var d = parseInt(tr.getAttribute('data-utc-day'), 10);
        var h = parseInt(tr.getAttribute('data-utc-hour'), 10);
        var startMs = startOfWeekUtc + d * 86400000 + h * 3600000;
        var endMs = startMs + 3 * 3600000;
        if (endMs <= now.getTime()) {
          startMs += 7 * 86400000;
          endMs += 7 * 86400000;
        }
        results.push({ tr: tr, startMs: startMs, endMs: endMs });
      });
      return results;
    }

    function fmtDuration(ms) {
      var mins = Math.max(0, Math.floor(ms / 60000));
      var d = Math.floor(mins / 1440);
      var h = Math.floor((mins % 1440) / 60);
      var m = mins % 60;
      if (isChinese) {
        return (d > 0 ? d + ' 天 ' : '') + h + ' 小时 ' + m + ' 分钟';
      }
      return (d > 0 ? d + 'd ' : '') + h + 'h ' + m + 'm';
    }

    function refreshWL5() {
      var now = new Date();
      var nowMs = now.getTime();
      var slots = buildSlots(now);
      var activeSlot = null;
      var nextSlot = null;

      slots.forEach(function (s) {
        var localCell = s.tr.querySelector('[data-local-slot]');
        var stateCell = s.tr.querySelector('[data-slot-state]');
        if (localCell) {
          localCell.textContent = slotFmt.format(new Date(s.startMs)) + ' – ' + endFmt.format(new Date(s.endMs));
        }
        if (nowMs >= s.startMs && nowMs < s.endMs) {
          activeSlot = s;
          if (stateCell) stateCell.textContent = isChinese ? '进行中' : 'LIVE NOW';
        } else {
          if (stateCell) stateCell.textContent = isChinese ? '待开放' : 'Upcoming';
          if (!nextSlot || s.startMs < nextSlot.startMs) nextSlot = s;
        }
      });

      if (activeSlot) {
        if (statusEl) statusEl.textContent = isChinese ? '当前开放中' : 'LIVE NOW';
        if (nextLabelEl) nextLabelEl.textContent = isChinese ? '当前大规模腐化狂潮正在进行' : 'Massive Corruption Frenzy is LIVE';
        if (cdEl) cdEl.textContent = (isChinese ? '本场剩余 ' : 'Ends in ') + fmtDuration(activeSlot.endMs - nowMs);
        if (detailEl) detailEl.textContent = (isChinese ? '本场本地时间：' : 'Active local window: ') + slotFmt.format(new Date(activeSlot.startMs)) + ' – ' + endFmt.format(new Date(activeSlot.endMs));
      } else if (nextSlot) {
        var stCell = nextSlot.tr.querySelector('[data-slot-state]');
        if (stCell) stCell.textContent = isChinese ? '下一场' : 'Next up';
        if (statusEl) statusEl.textContent = isChinese ? '等待下一场' : 'Next window scheduled';
        if (nextLabelEl) nextLabelEl.textContent = isChinese ? '距离下一场大规模腐化狂潮' : 'Next Massive Corruption Frenzy window';
        if (cdEl) cdEl.textContent = (isChinese ? '还有 ' : 'Opens in ') + fmtDuration(nextSlot.startMs - nowMs);
        if (detailEl) detailEl.textContent = (isChinese ? '下一场本地时间：' : 'Next local window: ') + slotFmt.format(new Date(nextSlot.startMs)) + ' – ' + endFmt.format(new Date(nextSlot.endMs));
      }
    }

    refreshWL5();
    window.setInterval(refreshWL5, 60000);
  });

  // 6. Star Map 62-tier & Personal Frenzy Cube Key Tracker
  document.querySelectorAll('[data-starmap-tracker]').forEach(function (box) {
    var tierEl = box.querySelector('[data-sm-tier]');
    var clEl = box.querySelector('[data-sm-clusters]');
    var keyEl = box.querySelector('[data-sm-keys]');
    var bossEl = box.querySelector('[data-sm-bosses]');
    var headOut = box.querySelector('[data-sm-headline]');
    var remOut = box.querySelector('[data-sm-rem-tiers]');
    var apaOut = box.querySelector('[data-sm-apastrons]');
    var cubeOut = box.querySelector('[data-sm-cubes]');
    var capOut = box.querySelector('[data-sm-cap]');
    var advOut = box.querySelector('[data-sm-advice]');
    if (!tierEl || !clEl || !keyEl || !bossEl) return;

    var storeKey = '7so_wl5_starmap_v1';
    try {
      var saved = JSON.parse(readStorage(storeKey) || 'null');
      if (saved) {
        if (typeof saved.tier === 'number') tierEl.value = saved.tier;
        if (typeof saved.clusters === 'number') clEl.value = saved.clusters;
        if (typeof saved.keys === 'number') keyEl.value = saved.keys;
        if (typeof saved.bosses === 'number') bossEl.value = saved.bosses;
      }
    } catch (e) {}

    function clamp(v, lo, hi) {
      var n = parseInt(v, 10);
      return isNaN(n) ? lo : Math.max(lo, Math.min(hi, n));
    }

    function updateSM() {
      var tier = clamp(tierEl.value, 0, 62);
      var clusters = clamp(clEl.value, 0, 8);
      var keys = clamp(keyEl.value, 0, 99999);
      var bosses = clamp(bossEl.value, 0, 3);
      saveStorage(storeKey, JSON.stringify({ tier: tier, clusters: clusters, keys: keys, bosses: bosses }));

      var pct = ((tier / 62) * 100).toFixed(1);
      var remTiers = 62 - tier;
      var apa = clusters * 5;
      var cubes = Math.floor(keys / 30);
      var remKeys = keys % 30;
      var openBossSlots = 3 - bosses;

      if (isChinese) {
        headOut.textContent = '当前第 ' + tier + ' / 62 级（完成 ' + pct + '%）';
        remOut.textContent = remTiers + ' 级';
        apaOut.textContent = apa + ' / 40 槽';
        cubeOut.textContent = cubes + ' 个（余 ' + remKeys + ' 把钥匙）';
        capOut.textContent = openBossSlots === 0 ? '已满 3/3（离线充能停滞）' : ('空余 ' + openBossSlots + ' 个（每 8 小时离线充能）');
        if (bosses === 3) {
          advOut.textContent = '个人腐化 Boss 已满 3/3！尽快清理至少 1 只（先净化周围 Abyss Flowers），否则每 8 小时的离线充能将暂停。';
        } else if (cubes < bosses) {
          advOut.textContent = '当前 Cube Keys 仅够开 ' + cubes + ' 个个人箱子（每个 30 把），不足以开完当前 ' + bosses + ' 只 Boss；可优先打免费开箱的周末 Massive 腐化狂潮。';
        } else {
          advOut.textContent = '钥匙储备充足，足以开启全部当前个人腐化 Boss 箱子；点满 3 条 Star Seeds 路径后别忘了用首次获得角色拿到的 Hero Points 升阶。';
        }
      } else {
        headOut.textContent = 'Tier ' + tier + ' / 62 (' + pct + '% complete)';
        remOut.textContent = remTiers + ' tiers';
        apaOut.textContent = apa + ' / 40 slots';
        cubeOut.textContent = cubes + ' cubes (' + remKeys + ' keys left)';
        capOut.textContent = openBossSlots === 0 ? 'Full 3/3 (offline gauge stalled)' : (openBossSlots + ' boss slot' + (openBossSlots > 1 ? 's' : '') + ' open (~8h offline fill)');
        if (bosses === 3) {
          advOut.textContent = 'Your personal boss queue is full at 3/3! Clear at least one boss soon (purify Abyss Flowers first) so your 8-hour offline gauge resumes filling.';
        } else if (cubes < bosses) {
          advOut.textContent = 'Your current Cube Keys cover ' + cubes + ' of your ' + bosses + ' active personal bosses (30 keys each). Prioritize weekend Massive Frenzy runs, which cost no extra currency to open.';
        } else {
          advOut.textContent = 'Your Cube Keys cover all active personal bosses. Fill all three 15-Seed Star Paths on your current tier before spending Hero Points to advance.';
        }
      }
    }

    [tierEl, clEl, keyEl, bossEl].forEach(function (el) {
      el.addEventListener('input', updateSM);
      el.addEventListener('change', updateSM);
    });
    updateSM();
  });

  // 7. Raid Weekly Reward & Key Planner
  document.querySelectorAll('[data-raid-planner]').forEach(function (box) {
    var claimedEl = box.querySelector('[data-rp-claimed]');
    var mysticEl = box.querySelector('[data-rp-mystic]');
    var chaosEl = box.querySelector('[data-rp-chaos]');
    var tierEl = box.querySelector('[data-rp-tier]');
    var headOut = box.querySelector('[data-rp-headline]');
    var remOut = box.querySelector('[data-rp-rem-weekly]');
    var totOut = box.querySelector('[data-rp-total-keys]');
    var mysOut = box.querySelector('[data-rp-mystic-status]');
    var extOut = box.querySelector('[data-rp-extra]');
    var advOut = box.querySelector('[data-rp-advice]');
    if (!claimedEl || !mysticEl || !chaosEl || !tierEl) return;

    function updateRP() {
      var claimed = Math.max(0, Math.min(2, parseInt(claimedEl.value, 10) || 0));
      var mystic = Math.max(0, parseInt(mysticEl.value, 10) || 0);
      var chaos = Math.max(0, parseInt(chaosEl.value, 10) || 0);
      var high = tierEl.value === 'high';
      var rem = 2 - claimed;
      var total = mystic + chaos;
      var extra = Math.max(0, total - rem);

      if (isChinese) {
        headOut.textContent = rem > 0 ? ('本周还剩 ' + rem + ' 次共享周奖励可领') : '本周 2/2 周奖励已全部领满';
        remOut.textContent = rem + ' / 2 次（本周双次合计最高 1,000 星碎）';
        totOut.textContent = total + ' 把（' + mystic + ' Mystic + ' + chaos + ' Chaos）';
        mysOut.textContent = mystic >= 3 ? ('已达上限（' + mystic + '/3），建议尽快消耗') : ('未满上限（' + mystic + '/3）');
        extOut.textContent = extra + ' 把钥匙（仅获 Boss Clear 掉落）';
        if (rem === 0) {
          advOut.textContent = '本周 2 次周奖励已拿满。可放心把多余钥匙投入 Cordin Underground Waterway 等副本刷装备掉落，注意别让 Mystic Key 卡在 3/3 满额。';
        } else if (high && chaos >= rem) {
          advOut.textContent = '建议优先消耗 ' + rem + ' 把 Chaos Key 打最高稳通难度（如 Cordin Hell/Abyss），把剩余 ' + rem + ' 次共享周奖励全部吃满，再用 Mystic Key 防溢出。';
        } else if (high && chaos > 0) {
          advOut.textContent = '先用完手头 ' + chaos + ' 把 Chaos Key 拿高阶周奖励，剩余 ' + (rem - chaos) + ' 次周奖励可等补 Chaos Key 或用 Mystic Key 补齐。';
        } else {
          advOut.textContent = '当前可用 Mystic Key 完成本周剩余 ' + rem + ' 次共享周奖励；推进主线至 Act 17 Episode 75 后可解锁 Cordin Raid 获取更高阶套装。';
        }
      } else {
        headOut.textContent = rem > 0 ? (rem + ' Weekly Reward' + (rem > 1 ? 's' : '') + ' still available') : 'Weekly 2/2 cap completed';
        remOut.textContent = rem + ' / 2 (up to 1,000 Star Fragments across 2 claims)';
        totOut.textContent = total + ' keys (' + mystic + ' Mystic + ' + chaos + ' Chaos)';
        mysOut.textContent = mystic >= 3 ? ('At cap (' + mystic + '/3) — spend 1 soon') : ('Below cap (' + mystic + '/3)');
        extOut.textContent = extra + ' keys (Boss Clear drops only)';
        if (rem === 0) {
          advOut.textContent = 'Your 2 shared Weekly Rewards are complete for the week. Spend remaining keys freely on Cordin Underground Waterway or target gear drops without letting Mystic Keys sit capped at 3/3.';
        } else if (high && chaos >= rem) {
          advOut.textContent = 'Use ' + rem + ' Chaos Key' + (rem > 1 ? 's' : '') + ' on your highest reliable Nightmare/Hell/Cordin clear first so every remaining Weekly Reward goes to top-tier runs, then spend Mystic Keys to avoid capping at 3.';
        } else if (high && chaos > 0) {
          advOut.textContent = 'Spend your ' + chaos + ' Chaos Key first on a top-tier clear, then either wait for another Chaos Key or finish the last ' + (rem - chaos) + ' weekly claim with Mystic Keys.';
        } else {
          advOut.textContent = 'Finish your remaining ' + rem + ' shared Weekly Reward claim' + (rem > 1 ? 's' : '') + ' with Mystic Keys before reset, and push Act 17 Episode 75 to unlock Cordin Raid sets.';
        }
      }
    }

    [claimedEl, mysticEl, chaosEl, tierEl].forEach(function (el) {
      el.addEventListener('input', updateRP);
      el.addEventListener('change', updateRP);
    });
    updateRP();
  });

  // 8. Equipment Bonus Lock Combinatorial Odds Calculator
  document.querySelectorAll('[data-lock-calc]').forEach(function (box) {
    var modeEl = box.querySelector('[data-lc-mode]');
    var slotsEl = box.querySelector('[data-lc-slots]');
    var lockedEl = box.querySelector('[data-lc-locked]');
    var poolEl = box.querySelector('[data-lc-pool]');
    var targEl = box.querySelector('[data-lc-targets]');
    var hitOut = box.querySelector('[data-lc-hit]');
    var openOut = box.querySelector('[data-lc-open]');
    var expOut = box.querySelector('[data-lc-expected]');
    var perfOut = box.querySelector('[data-lc-perfect]');
    var cmpOut = box.querySelector('[data-lc-compare]');
    var advOut = box.querySelector('[data-lc-advice]');
    if (!modeEl || !slotsEl || !lockedEl || !poolEl || !targEl) return;

    function comb(n, k) {
      if (k < 0 || k > n) return 0;
      if (k === 0 || k === n) return 1;
      k = Math.min(k, n - k);
      var res = 1;
      for (var i = 1; i <= k; i++) res = (res * (n - k + i)) / i;
      return res;
    }

    function updateLC() {
      var slots = Math.max(2, Math.min(5, parseInt(slotsEl.value, 10) || 3));
      var maxLock = modeEl.value === 'engraved' ? Math.min(2, slots - 1) : (slots - 1);
      lockedEl.max = String(maxLock);
      var locked = Math.max(0, Math.min(maxLock, parseInt(lockedEl.value, 10) || 0));
      if (parseInt(lockedEl.value, 10) > maxLock) lockedEl.value = String(maxLock);

      var openSlots = slots - locked;
      var poolTotal = Math.max(slots + 1, Math.min(40, parseInt(poolEl.value, 10) || 12));
      var availPool = Math.max(openSlots, poolTotal - locked);
      var targets = Math.max(1, Math.min(availPool, parseInt(targEl.value, 10) || 3));

      var pMissAll = comb(availPool - targets, openSlots) / comb(availPool, openSlots);
      var pHitOne = Math.max(0, Math.min(1, 1 - pMissAll));
      var expOne = pHitOne > 0 ? (1 / pHitOne) : 0;

      var pPerfect = targets >= openSlots ? (comb(targets, openSlots) / comb(availPool, openSlots)) : 0;
      var expPerf = pPerfect > 0 ? (1 / pPerfect) : 0;

      var totalTargets = Math.min(poolTotal, targets + locked);
      var pScratchAll = totalTargets >= slots ? (comb(totalTargets, slots) / comb(poolTotal, slots)) : 0;
      var expScratch = pScratchAll > 0 ? (1 / pScratchAll) : 0;
      var speedup = (expPerf > 0 && expScratch > 0) ? (expScratch / expPerf) : 1;

      if (isChinese) {
        hitOut.textContent = '单次至少再中 1 条目标概率 ' + (pHitOne * 100).toFixed(1) + '%';
        openOut.textContent = openSlots + ' 个未锁槽位（当前上限可锁 ' + maxLock + ' 条）';
        expOut.textContent = pHitOne > 0 ? ('约 ' + expOne.toFixed(1) + ' 次重洗') : '—';
        perfOut.textContent = pPerfect > 0 ? ((pPerfect * 100).toFixed(1) + '%（约 ' + expPerf.toFixed(1) + ' 次）') : '目标词条数少于未锁槽数';
        cmpOut.textContent = locked > 0 && pPerfect > 0 ? ('比从零全不锁洗毕业节省约 ' + speedup.toFixed(1) + ' 倍次数') : '锁住第 1 条好词条后即可显著降低洗练消耗';
        advOut.textContent = locked > 0
          ? ('已锁定 ' + locked + ' 条有效词条（零额外锁定费用），剩余 ' + openSlots + ' 个槽位每次有 ' + (pHitOne * 100).toFixed(1) + '% 概率再出一条心仪词条。')
          : ('当前未锁任何词条，每次重洗全部 ' + slots + ' 个槽位；一旦洗出 1 条理想词条应立刻勾选锁定保护。');
      } else {
        hitOut.textContent = (pHitOne * 100).toFixed(1) + '% chance for +1 target per reroll';
        openOut.textContent = openSlots + ' open slot' + (openSlots > 1 ? 's' : '') + ' (max ' + maxLock + ' locked)';
        expOut.textContent = pHitOne > 0 ? ('~' + expOne.toFixed(1) + ' rerolls') : '—';
        perfOut.textContent = pPerfect > 0 ? ((pPerfect * 100).toFixed(1) + '% (~' + expPerf.toFixed(1) + ' rerolls)') : 'Fewer targets than open slots';
        cmpOut.textContent = locked > 0 && pPerfect > 0 ? ('~' + speedup.toFixed(1) + 'x fewer rerolls than rolling all ' + slots + ' unlocked') : 'Locking your first keeper immediately multiplies completion odds';
        advOut.textContent = locked > 0
          ? ('With ' + locked + ' keeper' + (locked > 1 ? 's' : '') + ' locked at zero extra lock cost, each reroll gives a ' + (pHitOne * 100).toFixed(1) + '% uniform-pool chance to land another target line across ' + openSlots + ' open slot' + (openSlots > 1 ? 's' : '') + '.')
          : ('Rolling all ' + slots + ' slots unlocked gives a ' + (pHitOne * 100).toFixed(1) + '% chance to land your first target line—lock it immediately once it hits.');
      }
    }

    [modeEl, slotsEl, lockedEl, poolEl, targEl].forEach(function (el) {
      el.addEventListener('input', updateLC);
      el.addEventListener('change', updateLC);
    });
    updateLC();
  });

  // 9. Interactive Structured Database Search & Filter ([data-filter-table])
  document.querySelectorAll('[data-filter-table]').forEach(function (box) {
    var searchEl = box.querySelector('[data-ft-search]');
    var selects = Array.prototype.slice.call(box.querySelectorAll('select[data-ft-filter]'));
    var chips = Array.prototype.slice.call(box.querySelectorAll('[data-ft-chip]'));
    var rows = Array.prototype.slice.call(box.querySelectorAll('tbody tr'));
    var countEl = box.querySelector('[data-ft-count]');
    var emptyEl = box.querySelector('[data-ft-empty]');
    var resetBtn = box.querySelector('[data-ft-reset]');
    if (!rows.length) return;

    function applyFilter() {
      var q = searchEl ? searchEl.value.trim().toLowerCase() : '';
      var activeChip = '';
      var activeChipKey = '';
      chips.forEach(function (c) {
        if (c.classList.contains('is-active')) {
          activeChip = (c.getAttribute('data-ft-value') || '').toLowerCase();
          activeChipKey = c.getAttribute('data-ft-chip') || '';
        }
      });

      var shown = 0;
      rows.forEach(function (tr) {
        var visible = true;
        if (q) {
          var hay = (tr.textContent + ' ' + (tr.getAttribute('data-keywords') || '')).toLowerCase();
          if (hay.indexOf(q) === -1) visible = false;
        }
        if (visible) {
          selects.forEach(function (sel) {
            var val = (sel.value || '').toLowerCase();
            if (!val || val === 'all') return;
            var key = sel.getAttribute('data-ft-filter');
            var raw = (tr.getAttribute('data-' + key) || '').toLowerCase();
            var tokens = raw.split('|');
            if (tokens.indexOf(val) === -1 && raw.indexOf(val) === -1) {
              visible = false;
            }
          });
        }
        if (visible && activeChip && activeChip !== 'all' && activeChipKey) {
          var chipRaw = (tr.getAttribute('data-' + activeChipKey) || '').toLowerCase();
          var chipTokens = chipRaw.split('|');
          if (chipTokens.indexOf(activeChip) === -1) visible = false;
        }
        tr.hidden = !visible;
        if (visible) shown += 1;
      });

      if (countEl) {
        countEl.textContent = isChinese
          ? ('当前显示 ' + shown + ' / ' + rows.length + ' 条已核对记录')
          : ('Showing ' + shown + ' of ' + rows.length + ' verified entries');
      }
      if (emptyEl) {
        emptyEl.hidden = shown > 0;
      }
    }

    if (searchEl) searchEl.addEventListener('input', applyFilter);
    selects.forEach(function (sel) { sel.addEventListener('change', applyFilter); });
    chips.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var group = btn.getAttribute('data-ft-chip');
        chips.forEach(function (other) {
          if (other.getAttribute('data-ft-chip') === group) {
            other.classList.remove('is-active');
            other.setAttribute('aria-pressed', 'false');
          }
        });
        btn.classList.add('is-active');
        btn.setAttribute('aria-pressed', 'true');
        applyFilter();
      });
    });
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        if (searchEl) searchEl.value = '';
        selects.forEach(function (sel) { sel.value = 'all'; });
        chips.forEach(function (c) {
          var isAll = (c.getAttribute('data-ft-value') || '') === 'all';
          c.classList.toggle('is-active', isAll);
          c.setAttribute('aria-pressed', isAll ? 'true' : 'false');
        });
        applyFilter();
      });
    }
    applyFilter();
  });

  // 10. Version 2.5 Pet Fusion & Capture Planner ([data-pet-fusion-planner])
  document.querySelectorAll('[data-pet-fusion-planner]').forEach(function (box) {
    var baseEl = box.querySelector('[data-pf-base]');
    var stepEl = box.querySelector('[data-pf-step]');
    var repeatEl = box.querySelector('[data-pf-repeat]');
    var potionsEl = box.querySelector('[data-pf-potions]');
    var failsEl = box.querySelector('[data-pf-fails]');

    var headOut = box.querySelector('[data-pf-headline]');
    var capOut = box.querySelector('[data-pf-cap]');
    var remOut = box.querySelector('[data-pf-rem]');
    var captureOut = box.querySelector('[data-pf-capture]');
    var crystalOut = box.querySelector('[data-pf-crystal]');
    var adviceOut = box.querySelector('[data-pf-advice]');
    if (!baseEl || !stepEl || !repeatEl || !potionsEl || !failsEl) return;

    var laddersEn = {
      N: ['N (Base)', 'C (+1 grade)', 'R (+2 ceiling)'],
      C: ['C (Base)', 'R (+1 grade)', 'SR (+2 ceiling)'],
      R: ['R (Base)', 'SR (+1 grade)', '+2 grade above R (check in-game label)'],
      SR: ['SR (Base)', '+1 grade above SR', '+2 grade above SR (ceiling)']
    };
    var laddersZh = {
      N: ['N（初始品阶）', 'C（+1 阶）', 'R（+2 阶上限）'],
      C: ['C（初始品阶）', 'R（+1 阶）', 'SR（+2 阶上限）'],
      R: ['R（初始品阶）', 'SR（+1 阶）', '高于 R 两阶（上限，以游戏内品阶名为准）'],
      SR: ['SR（初始品阶）', '高于 SR 一阶', '高于 SR 两阶（上限）']
    };

    function updatePF() {
      var base = baseEl.value || 'R';
      var step = Math.max(0, Math.min(2, parseInt(stepEl.value, 10) || 0));
      var repeatable = repeatEl.value === 'yes';
      var potions = Math.max(0, Math.min(99, parseInt(potionsEl.value, 10) || 0));
      var fails = Math.max(0, Math.min(50, parseInt(failsEl.value, 10) || 0));
      var ladder = (isChinese ? laddersZh : laddersEn)[base] || (isChinese ? laddersZh.R : laddersEn.R);
      var rem = repeatable ? Math.max(0, 2 - step) : 0;
      var maxPets = potions * 7;

      if (isChinese) {
        if (!repeatable) {
          headOut.textContent = '不可融合（非可重复获取宠物）';
          capOut.textContent = '官方规则限制：仅可重复获取的 N/C/R/SR 宠物支持融合';
          remOut.textContent = '0 阶（受限于获取方式）';
          adviceOut.textContent = '405 号公告明确说明无法重复获取的宠物不能参与融合，请勿为其囤积药水或规划升阶。';
        } else if (rem === 0) {
          headOut.textContent = '已达最高融合上限（+2 阶）';
          capOut.textContent = ladder[0] + ' → ' + ladder[2];
          remOut.textContent = '剩余 0 阶（已封顶）';
          adviceOut.textContent = '该宠物已达到相对初始品阶 +2 阶的官方上限，多余同名宠物可留作其他融合任务或停止继续捕捉。';
        } else {
          headOut.textContent = '还可继续融合 ' + rem + ' 阶（当前：' + ladder[step] + '）';
          capOut.textContent = ladder[0] + ' → ' + ladder[1] + ' → ' + ladder[2];
          remOut.textContent = '还差 ' + rem + ' 次成功升阶到顶';
          adviceOut.textContent = '融合需要同品阶重复宠物；失败会消耗全部材料且不退还，同时给予 Engagement Crystalloid 并累计连续失败保底（官方未公开具体保底次数，请以游戏内提示为准）。融合任务为累计计数，无需逐条顺序解锁。';
        }
        captureOut.textContent = potions + ' 瓶魅惑药水最多覆盖 ' + maxPets + ' 只宠物（单瓶上限 7 只，保持原捕捉率）';
        crystalOut.textContent = fails > 0
          ? ('已记录 ' + fails + ' 次连续失败（每次失败均产出 Engagement Crystalloid；SR 及以上成功捕捉也会产出）')
          : '0 次失败记录（SR 及以上成功捕捉或融合失败均可获取 Engagement Crystalloid）';
      } else {
        if (!repeatable) {
          headOut.textContent = 'Not eligible for Pet Fusion';
          capOut.textContent = 'Official rule: only repeatable N, C, R, and SR Pets can fuse';
          remOut.textContent = '0 upgrades allowed';
          adviceOut.textContent = 'Article 405 excludes Pets that cannot be obtained repeatedly from Pet Fusion. Do not reserve potions or fusion materials for non-repeatable Pets.';
        } else if (rem === 0) {
          headOut.textContent = 'Fusion cap reached (+2 above base)';
          capOut.textContent = ladder[0] + ' → ' + ladder[2];
          remOut.textContent = '0 remaining grade steps';
          adviceOut.textContent = 'This Pet has reached the official +2 grade fusion ceiling above its base grade. Redirect extra Potion of Bewitchment uses to other repeatable Pets.';
        } else {
          headOut.textContent = rem + ' fusion tier' + (rem > 1 ? 's' : '') + ' remaining (' + ladder[step] + ')';
          capOut.textContent = ladder[0] + ' → ' + ladder[1] + ' → ' + ladder[2];
          remOut.textContent = rem + ' successful upgrade' + (rem > 1 ? 's' : '') + ' left to ceiling';
          adviceOut.textContent = 'Combine duplicate Pets of the same grade. Failed fusions consume materials without returning them, grant Engagement Crystalloid, and advance the consecutive-failure guarantee (exact threshold unpublished in Article 405). Pet Fusion Missions track cumulatively.';
        }
        captureOut.textContent = potions + ' Potion' + (potions === 1 ? '' : 's') + ' of Bewitchment → up to ' + maxPets + ' Pets covered (7 max per use, same base capture rate as Potion of Charm)';
        crystalOut.textContent = fails > 0
          ? (fails + ' consecutive failure' + (fails === 1 ? '' : 's') + ' logged (each failure yields Engagement Crystalloid; SR+ captures also yield it)')
          : '0 failures logged (Engagement Crystalloid comes from SR+ captures and failed fusions)';
      }
    }

    [baseEl, stepEl, repeatEl, potionsEl, failsEl].forEach(function (el) {
      el.addEventListener('input', updatePF);
      el.addEventListener('change', updatePF);
    });
    updatePF();
  });
})();
