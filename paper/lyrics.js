(() => {
  const music = document.querySelector('#music');
  if (!music) return;

  const stanzas = [
    [
      ["We got an apartment", "我们拥有一间公寓"],
      ["On center avenue", "坐落在中央大道"],
      ["With whitewashed walls & wooden floors", "白墙映衬着木质地板"],
      ["It's custom built for two", "专为两人量身打造"]
    ],
    [
      ["And we might not have a table or a bed frame", "也许我们没有餐桌，也没有床架"],
      ["We'll make do", "但我们将就着过也挺好"],
      ["No one's ever been as rich as me and you", "从未有人像你我这般富有"]
    ],
    [
      ["We drink sparkling water", "我们喝着气泡水"],
      ["As if it were champagne", "仿佛那是香槟佳酿"],
      ["And toast ourselves to all our wealth", "为我们的“财富”举杯庆贺"],
      ["Like \"here's to happy days\"", "高呼“敬这幸福时光”"]
    ],
    [
      ["Oh our credit card's in debt", "哦，我们的信用卡早已负债累累"],
      ["Because the rent here is insane", "只因这里的房租高得离谱"],
      ["But there's nothing that I would trade for me and you", "但没有任何事物，能让我交换与你的相伴"]
    ],
    [
      ["I'm not trying to deny", "我并非想要否认"],
      ["All the things money can buy", "金钱所能买到的一切"],
      ["Wouldn't it be nice", "那固然美好"],
      ["But we've got time enough to spend", "但我们拥有充裕的时光去挥霍"]
    ],
    [
      ["Yeh we still got our whole lives yet", "是的，我们还有漫长的一生"],
      ["So maybe down the line", "所以或许在未来的某天"],
      ["We'll be so much older", "当我们年华老去"],
      ["Buying fancy shoes", "穿着精致的鞋履"],
      ["And catching cabs with shopping bags down Melrose avenue", "手提购物袋，在梅尔罗斯大道拦下出租车"]
    ],
    [
      ["And we'll toast ourselves to all our wealth", "我们将再次为所有的“财富”干杯"],
      ["Like \"look how much we grew\"", "感叹道“看我们成长了多少”"],
      ["Yeh no one's ever been as rich as me and you", "是的，从未有人像你我这般富有"]
    ]
  ];

  const lyrics = document.createElement('dialog');
  lyrics.id = 'lyrics';
  lyrics.className = 'lyrics-sheet';
  lyrics.setAttribute('aria-labelledby', 'lyricsTitle');
  lyrics.innerHTML =
    '<div class="lyrics-head">' +
      '<small>NOW PLAYING</small>' +
      '<h2 id="lyricsTitle">Rich</h2>' +
      '<p>Lily Williams · How The Story Ends</p>' +
      '<button type="button" class="lyrics-close" aria-label="关闭歌词">✕</button>' +
    '</div>' +
    '<div class="lyrics-body" tabindex="0"></div>' +
    '<div class="lyrics-foot"><b>♫</b> 一直播放中 · 点外面或按 Esc 关闭</div>';

  const body = lyrics.querySelector('.lyrics-body');
  for (const stanza of stanzas) {
    const section = document.createElement('section');
    section.className = 'lyrics-stanza';
    for (const [en, zh] of stanza) {
      const enLine = document.createElement('p');
      enLine.className = 'en';
      enLine.lang = 'en';
      enLine.textContent = en;
      const zhLine = document.createElement('p');
      zhLine.className = 'zh';
      zhLine.lang = 'zh-CN';
      zhLine.textContent = zh;
      section.append(enLine, zhLine);
    }
    body.append(section);
  }
  const fr = document.createElement('p');
  fr.className = 'lyrics-fr';
  fr.lang = 'fr';
  fr.textContent = 'Je voulais que le monde entier sût combien tu étais belle';
  body.append(fr);
  const egg = document.createElement('div');
  egg.className = 'lyrics-egg';
  egg.setAttribute('aria-hidden', 'true');
  const eggLine = document.createElement('p');
  eggLine.textContent = '宝子，你是我最大的财富';
  egg.append(eggLine);
  lyrics.querySelector('.lyrics-foot').before(egg);
  document.body.append(lyrics);

  const selectionInLyrics = () => {
    const sel = window.getSelection();
    if (!sel || sel.isCollapsed || !sel.rangeCount) return false;
    const range = sel.getRangeAt(0);
    return lyrics.contains(sel.anchorNode) || lyrics.contains(sel.focusNode) || range.intersectsNode(body);
  };
  const revealEgg = () => {
    if (lyrics.classList.contains('egg-found')) return;
    lyrics.classList.add('egg-found');
    egg.setAttribute('aria-hidden', 'false');
  };
  let selectionTimer = 0;
  document.addEventListener('selectionchange', () => {
    clearTimeout(selectionTimer);
    if (!lyrics.open || lyrics.classList.contains('egg-found')) return;
    if (!selectionInLyrics()) return;
    selectionTimer = setTimeout(() => {
      if (lyrics.open && !lyrics.classList.contains('egg-found') && selectionInLyrics()) revealEgg();
    }, 900);
  });

  const openLyrics = () => {
    if (typeof window.song === 'function') window.song(true);
    if (lyrics.open) return;
    lyrics.classList.remove('egg-found');
    egg.setAttribute('aria-hidden', 'true');
    clearTimeout(selectionTimer);
    window.getSelection()?.removeAllRanges();
    lyrics.showModal();
    document.body.classList.add('lyrics-open');
    body.scrollTop = 0;
    body.focus({ preventScroll: true });
  };
  const closeLyrics = () => {
    if (lyrics.open) lyrics.close();
  };

  music.addEventListener('click', openLyrics);
  lyrics.querySelector('.lyrics-close').addEventListener('click', closeLyrics);
  lyrics.addEventListener('click', e => {
    if (e.target === lyrics) closeLyrics();
  });
  lyrics.addEventListener('close', () => {
    clearTimeout(selectionTimer);
    document.body.classList.remove('lyrics-open');
  });
  lyrics.addEventListener('keydown', e => e.stopPropagation());
})();
