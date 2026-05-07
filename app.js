/* =====================================================================
   未名搭子 · App Logic
   - Mock seed data (users / posts)
   - Algorithms: hot_score / match scoring / diversify
   - Components: card stack / masonry / radar / lab
   - Interactions: mode switch / swipe / sliders
   ===================================================================== */
(function () {
  'use strict';

  // ============================== DATA ==============================
  const USERS = [
    { id: 1, name: '林 · 同学', dept: '中文系 · 24', avatar: 'https://picsum.photos/seed/wmd_u1/120/120', score: 4.7, active: 12, gender: '女' },
    { id: 2, name: '陈 · 同学', dept: '光华 · 23', avatar: 'https://picsum.photos/seed/wmd_u2/120/120', score: 4.5, active: 32, gender: '男' },
    { id: 3, name: '张 · 同学', dept: '物理 · 22', avatar: 'https://picsum.photos/seed/wmd_u3/120/120', score: 4.9, active: 6, gender: '男' },
    { id: 4, name: '苏 · 同学', dept: '社会学 · 24', avatar: 'https://picsum.photos/seed/wmd_u4/120/120', score: 4.6, active: 18, gender: '女' },
    { id: 5, name: '何 · 同学', dept: '艺术 · 25', avatar: 'https://picsum.photos/seed/wmd_u5/120/120', score: 3.9, active: 48, gender: '女' },
    { id: 6, name: '周 · 同学', dept: '生科 · 23', avatar: 'https://picsum.photos/seed/wmd_u6/120/120', score: 4.4, active: 24, gender: '男' },
    { id: 7, name: '柳 · 同学', dept: '法学 · 22', avatar: 'https://picsum.photos/seed/wmd_u7/120/120', score: 4.8, active: 4, gender: '女' },
    { id: 8, name: '邱 · 同学', dept: '信科 · 24', avatar: 'https://picsum.photos/seed/wmd_u8/120/120', score: 4.2, active: 60, gender: '男' },
  ];

  // 寻找搭子卡片
  const MATCH_POSTS = [
    {
      id: 'm1',
      author: USERS[0],
      time: '19:30',
      timeFull: '今晚 19:30',
      place: '二教 105',
      category: '期末刷夜',
      catTone: 'gold',
      quote: '想找一起肝高数B的，最好不带 AirPods 的电子木鱼……',
      credit: 4,
      matched: 23,
    },
    {
      id: 'm2',
      author: USERS[3],
      time: '21:00',
      timeFull: '今晚 21:00',
      place: '未名湖北岸',
      category: '未名猫猫',
      catTone: 'cyan',
      quote: '猫猫今天会出来吗？带零食一起去喂喂，安静的人优先。',
      credit: 4,
      matched: 11,
    },
    {
      id: 'm3',
      author: USERS[2],
      time: '12:30',
      timeFull: '中午 12:30',
      place: '燕南食堂',
      category: '干饭',
      catTone: 'paper',
      quote: '一个人吃饭太空，找个能聊但不查户口的搭子。',
      credit: 5,
      matched: 47,
    },
  ];

  // 一人玩耍瀑布流
  const SOLO_POSTS = [
    { id: 's1', title: '未名湖夜骑路线（含猫猫出没点位）', cat: 'bike',  img: 'https://picsum.photos/seed/wmd_s1/600/820', likes: 234, B: 89, C: 18, V: 5210, ageH: 72, big: true },
    { id: 's2', title: '勺园独自喝咖啡的角落',                cat: 'cafe',  img: 'https://picsum.photos/seed/wmd_s2/600/600', likes: 89,  B: 31, C: 6,  V: 1820, ageH: 36, offset: true },
    { id: 's3', title: '静园四院的猫地图',                    cat: 'cat',   img: 'https://picsum.photos/seed/wmd_s3/600/720', likes: 412, B: 156, C: 33, V: 9300, ageH: 96 },
    { id: 's4', title: '银杏季最佳拍照机位 7 处',             cat: 'foliage', img: 'https://picsum.photos/seed/wmd_s4/600/700', likes: 378, B: 142, C: 22, V: 8120, ageH: 48 },
    { id: 's5', title: '一个人的图书馆早八仪式',              cat: 'study', img: 'https://picsum.photos/seed/wmd_s5/600/780', likes: 67,  B: 21, C: 4,  V: 1200, ageH: 12, offset: true },
    { id: 's6', title: '燕南园的午后散步路线',                cat: 'foliage', img: 'https://picsum.photos/seed/wmd_s6/600/640', likes: 152, B: 58, C: 12, V: 3420, ageH: 60 },
    { id: 's7', title: '凌晨三点的二教自习室',                cat: 'night', img: 'https://picsum.photos/seed/wmd_s7/600/740', likes: 198, B: 76, C: 14, V: 4180, ageH: 24 },
    { id: 's8', title: '未名湖钓鱼老爷爷采访',                cat: 'cat',   img: 'https://picsum.photos/seed/wmd_s8/600/680', likes: 521, B: 201, C: 41, V: 11200, ageH: 120, offset: true },
  ];

  const CAT_LABEL = {
    cat: '猫猫',
    bike: '夜骑',
    cafe: '咖啡',
    study: '自习',
    foliage: '银杏',
    night: '深夜',
  };

  // 候选人匹配池
  const MATCH_CANDIDATES = USERS.slice(1).map((u, i) => ({
    user: u,
    distance: 0.3 + Math.random() * 1.8,
    lastActiveMin: u.active,
  }));

  // ============================== ALGORITHMS ==============================

  /**
   * Hot score = (L + 0.6B + 0.3C - 1) / (T + 2)^G * log10(V + 10)
   * @returns {number}
   */
  function hotScore(L, B, C, V, T, G) {
    const num = Math.max(L + 0.6 * B + 0.3 * C - 1, 0);
    const den = Math.pow(T + 2, G);
    const view = Math.log10(V + 10);
    return (num / den) * view;
  }

  /**
   * 一键匹配候选人评分 - 越小越好
   * 优先级：信誉差 → 距离 → 活跃度
   */
  function matchScore(candidate, mySS, radiusKm, tolerance) {
    const dScore = Math.abs(candidate.user.score - mySS);
    if (dScore > tolerance) return { rejected: true, reason: '信誉差超阈' };
    if (candidate.distance > radiusKm) return { rejected: true, reason: '距离超阈' };

    // 综合得分（越小越优先），lex 主导项是 dScore
    const composite = dScore * 100 + candidate.distance * 10 + (candidate.lastActiveMin / 60);
    return {
      rejected: false,
      composite,
      dScore,
      distance: candidate.distance,
      lastActiveMin: candidate.lastActiveMin,
    };
  }

  /**
   * 多样性兜底：top50 → top20，同 category 不超过 maxPerCat
   */
  function diversify(top50, limit, maxPerCat) {
    const bucket = new Map();
    for (const p of top50) {
      if (!bucket.has(p.cat)) bucket.set(p.cat, []);
      bucket.get(p.cat).push(p);
    }
    const result = [];
    let idx = 0;
    while (result.length < limit) {
      let pushedThisRound = false;
      for (const [cat, arr] of bucket.entries()) {
        if (arr.length > idx) {
          const inResult = result.filter(r => r.cat === cat).length;
          if (inResult < maxPerCat) {
            result.push(arr[idx]);
            pushedThisRound = true;
            if (result.length === limit) break;
          }
        }
      }
      idx++;
      if (!pushedThisRound || idx > 50) break;
    }
    return result;
  }

  // ============================== COMPONENTS ==============================

  /** Render card stack (Mode A) */
  function renderCardStack() {
    const root = document.getElementById('cardStack');
    if (!root) return;
    root.innerHTML = '';
    state.matchPosts.forEach((post, idx) => {
      if (idx > 2) return;
      const el = document.createElement('div');
      el.className = `match-card depth-${idx}`;
      el.dataset.postId = post.id;
      el.innerHTML = `
        <div class="card-time">
          <span class="h">${post.time}</span>
          <span class="place">${post.place}</span>
        </div>
        <span class="card-cat ${post.catTone === 'cyan' ? 'cat-cyan' : post.catTone === 'paper' ? 'cat-paper' : ''}">
          📌 ${post.category}
        </span>
        <p class="card-quote">${post.quote}</p>
        <div class="card-foot">
          <div class="card-author">
            <img src="${post.author.avatar}" alt="${post.author.name}" />
            <div class="card-author-meta">
              <strong>燕园·${post.author.name.split(' · ')[0]}</strong>
              <small>信用 ${post.author.score} · 已匹配 ${post.matched} 次</small>
            </div>
          </div>
          <div class="credit-bars" aria-label="信用分">
            ${Array.from({ length: 5 }).map((_, i) => {
              const filled = i < post.credit;
              const high = post.credit === 5;
              return `<i class="${filled ? (high ? 'high' : 'on') : ''}"></i>`;
            }).join('')}
          </div>
        </div>
      `;
      root.appendChild(el);
    });
  }

  /** Render masonry (Mode B) */
  function renderMasonry() {
    const root = document.getElementById('masonry');
    if (!root) return;
    root.innerHTML = SOLO_POSTS.map(p => `
      <a class="masonry-card ${p.offset ? 'offset' : ''}" href="#solo">
        <img src="${p.img}" alt="${p.title}" loading="lazy" />
        <div class="masonry-meta">
          <h5>${p.title}</h5>
          <span class="heart">${p.likes}</span>
        </div>
      </a>
    `).join('');
  }

  /** Render radar chart (Profile) */
  function renderRadar(scores, avgScores) {
    const svg = document.getElementById('radarSvg');
    if (!svg) return;
    svg.innerHTML = '';
    const NS = 'http://www.w3.org/2000/svg';
    const R = 130;
    const dims = ['punc', 'bnd', 'cmf', 'chm'];
    const labels = { punc: '守约度', bnd: '边界感', cmf: '舒适度', chm: '合拍度' };
    // 4 axes: top, right, bottom, left  => angles -90, 0, 90, 180
    const angles = { punc: -Math.PI / 2, bnd: 0, cmf: Math.PI / 2, chm: Math.PI };

    function pt(score, dim) {
      const r = (score / 5) * R;
      const a = angles[dim];
      return [Math.cos(a) * r, Math.sin(a) * r];
    }

    // grid rings
    [1, 2, 3, 4, 5].forEach(s => {
      const points = dims.map(d => pt(s, d).join(',')).join(' ');
      const poly = document.createElementNS(NS, 'polygon');
      poly.setAttribute('points', points);
      poly.setAttribute('fill', 'none');
      poly.setAttribute('stroke', '#E5E7EB');
      poly.setAttribute('stroke-dasharray', s === 5 ? '0' : '3 3');
      poly.setAttribute('stroke-width', s === 5 ? '1.2' : '0.8');
      svg.appendChild(poly);
    });

    // axis lines
    dims.forEach(d => {
      const [x, y] = pt(5, d);
      const line = document.createElementNS(NS, 'line');
      line.setAttribute('x1', 0); line.setAttribute('y1', 0);
      line.setAttribute('x2', x); line.setAttribute('y2', y);
      line.setAttribute('stroke', '#E5E7EB');
      line.setAttribute('stroke-width', '0.6');
      svg.appendChild(line);
    });

    // average shape (mist)
    if (avgScores) {
      const avgPoints = dims.map(d => pt(avgScores[d], d).join(',')).join(' ');
      const avg = document.createElementNS(NS, 'polygon');
      avg.setAttribute('points', avgPoints);
      avg.setAttribute('fill', 'rgba(156, 163, 175, 0.18)');
      avg.setAttribute('stroke', '#9CA3AF');
      avg.setAttribute('stroke-width', '1');
      avg.setAttribute('stroke-dasharray', '2 4');
      svg.appendChild(avg);
    }

    // current shape (cyan)
    const points = dims.map(d => pt(scores[d], d).join(',')).join(' ');
    const main = document.createElementNS(NS, 'polygon');
    main.setAttribute('points', points);
    main.setAttribute('fill', 'rgba(123, 179, 201, 0.42)');
    main.setAttribute('stroke', '#E8C547');
    main.setAttribute('stroke-width', '1.5');
    main.setAttribute('stroke-linejoin', 'round');
    svg.appendChild(main);

    // vertex dots + labels
    dims.forEach(d => {
      const [x, y] = pt(scores[d], d);
      // dot
      const dot = document.createElementNS(NS, 'circle');
      dot.setAttribute('cx', x); dot.setAttribute('cy', y);
      dot.setAttribute('r', 4);
      dot.setAttribute('fill', '#E8C547');
      dot.setAttribute('stroke', '#fff');
      dot.setAttribute('stroke-width', '1.5');
      svg.appendChild(dot);
      // label
      const [lx, ly] = pt(5.5, d);
      const text = document.createElementNS(NS, 'text');
      text.setAttribute('x', lx);
      text.setAttribute('y', ly + (d === 'punc' ? -8 : d === 'cmf' ? 18 : 4));
      text.setAttribute('text-anchor', d === 'bnd' ? 'start' : d === 'chm' ? 'end' : 'middle');
      text.setAttribute('fill', '#1F2024');
      text.setAttribute('font-family', 'Noto Serif SC, serif');
      text.setAttribute('font-size', '14');
      text.setAttribute('font-weight', '500');
      text.textContent = labels[d];
      svg.appendChild(text);
      // small score under label
      const sc = document.createElementNS(NS, 'text');
      sc.setAttribute('x', lx);
      sc.setAttribute('y', ly + (d === 'punc' ? 8 : d === 'cmf' ? 32 : 20));
      sc.setAttribute('text-anchor', d === 'bnd' ? 'start' : d === 'chm' ? 'end' : 'middle');
      sc.setAttribute('fill', '#9CA3AF');
      sc.setAttribute('font-family', 'DM Serif Display, serif');
      sc.setAttribute('font-size', '13');
      sc.textContent = scores[d].toFixed(1);
      svg.appendChild(sc);
    });

    // total in center
    const total = (scores.punc + scores.bnd + scores.cmf + scores.chm) / 4;
    document.getElementById('radarTotal').textContent = total.toFixed(1);
  }

  /** Render hot score lab */
  function renderHotLab() {
    const inputs = ['L', 'B', 'C', 'V', 'T', 'G'].map(k => ({
      key: k,
      el: document.getElementById('in' + k),
      label: document.getElementById('lbl' + k),
    }));
    const out = document.getElementById('hotOut');
    const bar = document.getElementById('hotBar');
    const hint = document.getElementById('hotHint');
    const cmpT = document.getElementById('cmpT');
    const cmpI = document.getElementById('cmpI');
    const cmpS = document.getElementById('cmpS');

    function update() {
      const vals = {};
      inputs.forEach(({ key, el, label }) => {
        const v = parseFloat(el.value);
        vals[key] = v;
        label.textContent = (key === 'G' ? v.toFixed(2) : v % 1 === 0 ? v.toString() : v.toFixed(1));
      });
      const score = hotScore(vals.L, vals.B, vals.C, vals.V, vals.T, vals.G);
      out.textContent = score.toFixed(2);
      // bar (cap at 50 for visual)
      const pct = Math.min(100, (score / 15) * 100);
      bar.style.width = pct + '%';
      // hint
      if (vals.T < 4) {
        hint.textContent = '一篇刚冒头的新帖。曝光红利让它有机会被看到。';
      } else if (vals.T > 48 && score > 3) {
        hint.textContent = '老帖还在霸榜，说明确实是社区共识级好内容。';
      } else if (score < 1) {
        hint.textContent = '热度偏低，进不了首页 Top 50。';
      } else if (score > 8) {
        hint.textContent = '当前帖处在"刚发出来就被认可"的高分区间。';
      } else {
        hint.textContent = '中等热度，可能在第二屏。';
      }
      // compare row
      cmpT.textContent = vals.T + 'h';
      cmpI.textContent = `${vals.L}/${vals.B}/${vals.C}/${vals.V}`;
      cmpS.textContent = score.toFixed(2);
    }

    inputs.forEach(({ el }) => el.addEventListener('input', update));
    update();
  }

  /** Render match scoring lab */
  function renderMatchLab() {
    const meEl = document.getElementById('meScore');
    const meOut = document.getElementById('meScoreOut');
    const radEl = document.getElementById('radius');
    const radOut = document.getElementById('radiusOut');
    const tolEl = document.getElementById('tol');
    const tolOut = document.getElementById('tolOut');
    const list = document.getElementById('matchList');

    function update() {
      const ss = parseFloat(meEl.value);
      const rad = parseFloat(radEl.value);
      const tol = parseFloat(tolEl.value);
      meOut.textContent = ss.toFixed(1);
      radOut.textContent = rad.toFixed(1);
      tolOut.textContent = tol.toFixed(1);

      const scored = MATCH_CANDIDATES.map(c => ({
        ...c,
        result: matchScore(c, ss, rad, tol),
      }));
      const accepted = scored.filter(c => !c.result.rejected)
        .sort((a, b) => a.result.composite - b.result.composite);
      const rejected = scored.filter(c => c.result.rejected);

      list.innerHTML = [
        ...accepted.map((c, idx) => `
          <div class="match-row ${idx === 0 ? 'is-best' : ''}">
            <img class="avatar" src="${c.user.avatar}" alt="${c.user.name}" />
            <div class="info">
              <strong>${c.user.name} ${idx === 0 ? '<small style="color:var(--gold)">· 最佳匹配</small>' : ''}</strong>
              <small>${c.user.dept} · 信誉 <code>${c.user.score.toFixed(1)}</code></small>
            </div>
            <div class="deltas">
              <span>Δ信誉 ${c.result.dScore.toFixed(2)}</span>
              <span>距离 ${c.result.distance.toFixed(2)} km</span>
              <span>活跃 ${c.result.lastActiveMin}m 前</span>
            </div>
            <div class="score">
              <b>${(100 - c.result.composite).toFixed(0)}</b>
              <small>match</small>
            </div>
          </div>
        `),
        ...rejected.map(c => `
          <div class="match-row is-rejected">
            <img class="avatar" src="${c.user.avatar}" alt="${c.user.name}" />
            <div class="info">
              <strong>${c.user.name}</strong>
              <small>${c.user.dept}</small>
            </div>
            <div class="deltas">
              <span class="bad">⨯ ${c.result.reason}</span>
            </div>
            <div class="score">
              <b>—</b>
              <small>过滤</small>
            </div>
          </div>
        `),
      ].join('');
    }

    [meEl, radEl, tolEl].forEach(el => el.addEventListener('input', update));
    update();
  }

  /** Render diversify lab */
  function renderDiversifyLab() {
    const raw = document.getElementById('rawList');
    const div = document.getElementById('diverseList');

    // 模拟一个"猫猫帖霸榜"的原始 Top 20
    const skewed = [
      ...Array.from({ length: 9 }).map((_, i) => ({ id: `r${i}`, cat: 'cat', label: '猫猫' })),
      ...Array.from({ length: 5 }).map((_, i) => ({ id: `b${i}`, cat: 'bike', label: '夜骑' })),
      ...Array.from({ length: 3 }).map((_, i) => ({ id: `f${i}`, cat: 'foliage', label: '银杏' })),
      ...Array.from({ length: 2 }).map((_, i) => ({ id: `c${i}`, cat: 'cafe', label: '咖啡' })),
      ...Array.from({ length: 1 }).map((_, i) => ({ id: `s${i}`, cat: 'study', label: '自习' })),
    ];

    raw.innerHTML = skewed.map(p =>
      `<span class="cat-chip cat-${p.cat}">${p.label}</span>`
    ).join('');

    const diversed = diversify(skewed, 12, 3);
    div.innerHTML = diversed.map(p =>
      `<span class="cat-chip cat-${p.cat}">${p.label}</span>`
    ).join('');
  }

  // ============================== INTERACTIONS ==============================

  /** Mode switching */
  function setupModeSwitch() {
    const tabs = document.querySelectorAll('.mode-tab');
    const screen = document.getElementById('phoneScreen');
    const panes = document.querySelectorAll('.mode-pane');
    tabs.forEach(t => {
      t.addEventListener('click', () => {
        const mode = t.dataset.mode;
        screen.dataset.mode = mode;
        tabs.forEach(x => {
          const active = x.dataset.mode === mode;
          x.classList.toggle('is-active', active);
          x.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        panes.forEach(p => p.classList.toggle('is-active', p.dataset.pane === mode));
      });
    });
  }

  /** Card swipe simulation */
  function setupCardSwipe() {
    const stack = document.getElementById('cardStack');
    const skipBtn = document.getElementById('btnSkip');
    const inviteBtn = document.getElementById('btnInvite');
    const hiBtn = document.getElementById('btnHi');

    function fly(direction) {
      const top = stack.querySelector('.match-card.depth-0');
      if (!top) return;
      top.classList.add(direction === 'left' ? 'fly-left' : 'fly-right');
      // particles for invite
      if (direction === 'right') burst(stack);
      setTimeout(() => {
        // rotate posts
        const removed = state.matchPosts.shift();
        state.matchPosts.push(removed);
        renderCardStack();
      }, 540);
    }

    skipBtn.addEventListener('click', () => fly('left'));
    inviteBtn.addEventListener('click', () => fly('right'));
    hiBtn.addEventListener('click', () => {
      const top = stack.querySelector('.match-card.depth-0');
      if (!top) return;
      top.animate(
        [
          { transform: 'translateY(0) scale(1)' },
          { transform: 'translateY(-8px) scale(1.02)' },
          { transform: 'translateY(0) scale(1)' },
        ],
        { duration: 420, easing: 'cubic-bezier(0.22,1,0.36,1)' }
      );
    });
  }

  /** Particle burst on invite */
  function burst(container) {
    const layer = document.createElement('div');
    layer.className = 'particles';
    container.appendChild(layer);
    const cx = container.offsetWidth / 2;
    const cy = container.offsetHeight * 0.3;
    for (let i = 0; i < 6; i++) {
      const p = document.createElement('div');
      p.className = 'particle';
      const angle = (Math.PI / 6) * i - Math.PI / 4;
      const dist = 80 + Math.random() * 60;
      p.style.left = cx + 'px';
      p.style.top = cy + 'px';
      p.style.setProperty('--end', `translate(${Math.cos(angle) * dist}px, ${Math.sin(angle) * dist - 40}px) scale(0.4)`);
      p.style.background = i % 2 === 0 ? '#E8C547' : '#D63B43';
      layer.appendChild(p);
    }
    setTimeout(() => layer.remove(), 1200);
  }

  /** Radar sliders */
  function setupRadarSliders() {
    const sliders = document.querySelectorAll('.radar-controls input[type="range"]');
    const outs = {
      punc: document.getElementById('outPunc'),
      bnd: document.getElementById('outBnd'),
      cmf: document.getElementById('outCmf'),
      chm: document.getElementById('outChm'),
    };
    const scores = { punc: 4.8, bnd: 4.9, cmf: 4.6, chm: 4.5 };
    const avg = { punc: 4.2, bnd: 4.4, cmf: 4.0, chm: 4.3 };

    function update() {
      sliders.forEach(s => {
        const dim = s.dataset.dim;
        scores[dim] = parseFloat(s.value);
        outs[dim].textContent = scores[dim].toFixed(1);
      });
      renderRadar(scores, avg);
    }
    sliders.forEach(s => s.addEventListener('input', update));
    renderRadar(scores, avg);
  }

  /** Solo article reaction */
  function setupReaction() {
    const btn = document.getElementById('reactionBtn');
    const num = document.getElementById('likeNum');
    if (!btn) return;
    let liked = false;
    let count = parseInt(num.textContent, 10);
    btn.addEventListener('click', () => {
      liked = !liked;
      count += liked ? 1 : -1;
      num.textContent = count;
      btn.dataset.reacted = liked ? 'true' : 'false';
      btn.querySelector('.heart').textContent = liked ? '♥' : '♡';
      if (liked) {
        btn.animate(
          [{ transform: 'scale(1)' }, { transform: 'scale(1.3)' }, { transform: 'scale(1)' }],
          { duration: 360, easing: 'cubic-bezier(0.22,1,0.36,1)' }
        );
      }
    });
  }

  /** Smooth scroll for nav */
  function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(a => {
      a.addEventListener('click', e => {
        const id = a.getAttribute('href');
        if (id.length <= 1) return;
        const target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  /** Reveal on scroll */
  function setupReveal() {
    const els = document.querySelectorAll('.section-head, .swatch, .bento-card, .lab-card, .phone-frame, .solo-article');
    els.forEach(el => el.classList.add('reveal'));
    if (!('IntersectionObserver' in window)) {
      els.forEach(el => el.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach(el => io.observe(el));
  }

  // ============================== STATE & INIT ==============================
  const state = {
    matchPosts: [...MATCH_POSTS],
  };

  function init() {
    // components
    renderCardStack();
    renderMasonry();
    renderHotLab();
    renderMatchLab();
    renderDiversifyLab();
    // interactions
    setupModeSwitch();
    setupCardSwipe();
    setupRadarSliders();
    setupReaction();
    setupSmoothScroll();
    setupReveal();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
