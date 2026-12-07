/**
 * KISS OF LIFE 資料檔
 * 整理時間：2026-12（資料來自公開報導與官方社群，若官方有更新請直接修改本檔）
 * 欄位說明請見 src/data/groups/_template.js
 */
export default {
  id: 'kiss-of-life',
  order: 14,
  name: 'KISS OF LIFE',
  nameKo: '키스오브라이프',
  agency: 'S2 Entertainment',
  country: '韓國',
  debut: '2023.07.05',
  debutNote: '出道迷你一輯《KISS OF LIFE》，主打歌〈Shhh〉',
  fandom: 'KISSY（키씨）',
  commonsCategory: 'Kiss of Life',
  tagline: '以 R&B 與嘻哈為基底的四人實力派女團，用音樂與舞台為樂壇注入新生命。',

  theme: { accent: '#ff3864', accent2: '#ff9f43' },

  intro: [
    'KISS OF LIFE（키스오브라이프，簡稱 KIOF）是 S2 Entertainment 於 2023 年推出的四人女子團體，由 JULIE、NATTY、BELLE 與 HANEUL 組成。團名寓意為音樂界進行「人工呼吸」，用強烈的音樂與舞台魅力注入全新活力。',
    '2023 年 7 月 5 日以同名迷你一輯《KISS OF LIFE》出道，發片前便罕見地替四位成員各自推出個人單曲 MV（〈Sugarcoat〉、〈Countdown〉、〈Kitty Cat〉、〈Play Love Games〉），展現全員主唱與表演實力；之後以〈Bad News〉、〈Nobody Knows〉、〈Midas Touch〉逐步累積高評價。',
    '2024 年 7 月推出的夏日數位單曲〈Sticky〉在《THE SHOW》奪下出道首座音樂節目冠軍並打入韓國音源榜前三與 Billboard 榜單；10 月迷你三輯《Lose Yourself》收錄曲〈Igloo〉更以酷帥舞台在全球爆紅，並展開首次世界巡迴演唱會「KISS ROAD」。',
    '2025 年發行迷你四輯《224》（主打〈Lips Hips Kiss〉）並以《Tokyo Mission Start》正式於日本出道；2026 年接連推出單曲二輯《Who is she》、單曲三輯《SWEAT》與冬日數位單曲〈Greedy〉，持續以鮮明的成熟歐美 R&B 曲風活躍於國際舞台。'
  ],

  facts: [
    { label: '出道日', value: '2023.07.05' },
    { label: '成員', value: '4 人' },
    { label: '官方粉絲名', value: 'KISSY（키씨）' },
    { label: '所屬公司', value: 'S2 Entertainment' }
  ],

  links: {
    instagram: 'https://www.instagram.com/kissoflife_s2/',
    youtube: 'https://www.youtube.com/@KISSOFLIFE_official',
    x: 'https://x.com/KISSOFLIFE_S2',
    tiktok: 'https://www.tiktok.com/@kissoflife_official',
    website: 'https://www.s2ent.co.kr/34'
  },

  // ─── 成員（依隊內年齡排序） ───────────────────────────────
  members: [
    {
      id: 'julie',
      stageName: 'JULIE',
      nameZh: '朱莉',
      nameKo: '쥴리',
      nameEn: 'Julie Han',
      wiki: 'Julie (singer, born 2000)',
      birth: '2000.03.29',
      nationality: '韓國／美國',
      roles: ['隊長', 'Main Rapper', 'Lead Dancer'],
      color: '#ff9f43',
      bio: '隊長兼主 Rapper，出生於美國夏威夷，曾於 THEBLACKLABEL 練習多年。歐美感十足的節奏掌握與極具感染力的舞台魅力，是團體的靈魂人物。',
      facts: ['隊長', '隊內最年長', '夏威夷出身']
    },
    {
      id: 'natty',
      stageName: 'NATTY',
      nameZh: '娜蒂',
      nameKo: '나띠',
      nameEn: 'Ahnatchaya Suputhipong',
      wiki: 'Natty (singer)',
      birth: '2002.05.30',
      nationality: '泰國',
      roles: ['Main Dancer', 'Lead Rapper', 'Vocalist'],
      color: '#9b59b6',
      bio: '泰國曼谷出身的主舞擔當，曾參與《SIXTEEN》與《偶像學校》並於 2020 年 Solo 出道。個人曲〈Sugarcoat〉展現細膩 R&B 嗓音與頂級舞蹈實力。',
      facts: ['泰國籍成員', 'Main Dancer', '《SIXTEEN》出身']
    },
    {
      id: 'belle',
      stageName: 'BELLE',
      nameZh: '沈寭園',
      nameKo: '벨',
      nameEn: 'Shim Hye-won',
      wiki: 'Belle (singer)',
      birth: '2004.03.20',
      nationality: '韓國／美國',
      roles: ['Main Vocalist'],
      color: '#ff5c93',
      bio: '主唱擔當，出生於美國西雅圖，父親為 90 年代知名歌手沈信。出道前即參與 LE SSERAFIM〈UNFORGIVEN〉等歌曲詞曲創作，以極具穿透力的海豚高音聞名。',
      facts: ['Main Vocal', '創作型偶像', '海豚高音']
    },
    {
      id: 'haneul',
      stageName: 'HANEUL',
      nameZh: '元하늘',
      nameKo: '하늘',
      nameEn: 'Won Ha-neul',
      birth: '2005.05.25',
      nationality: '韓國',
      roles: ['Lead Vocalist', '忙內'],
      color: '#4dabf7',
      bio: '隊內忙內兼領唱，京畿道水原出身，曾為韓國青年冰球代表隊成員。清亮穩定的現場唱功與可愛反差感，讓她成為團體最堅實的忙內支柱。',
      facts: ['忙內', 'Vocal Line', '前冰球選手']
    }
  ],

  videos: [
    {
      title: 'Sticky',
      youtubeId: 'IajeQM00yfE',
      date: '2024.07.01',
      kind: '數位單曲 M/V',
      badge: '音樂節目初一位',
      note: '席捲夏日榜單的代表作，拿下團體首座音樂節目冠軍。'
    },
    {
      title: 'Midas Touch',
      youtubeId: 'oKVYm8mIUdo',
      date: '2024.04.03',
      kind: '單曲一輯主打 M/V',
      note: '2000 年代復古舞曲風格，助團體人氣大幅躍升。'
    },
    {
      title: 'Greedy',
      youtubeId: '9AzCkUyVmdE',
      date: '2026.11.25',
      kind: '冬日數位單曲 M/V',
      badge: '最新發行',
      note: '2026 年底推出的冬日數位單曲。'
    },
    {
      title: 'Who is she',
      youtubeId: 'ygYPwsjyCzQ',
      date: '2026.04.06',
      kind: '單曲二輯主打 M/V',
      note: '2026 年春季回歸主打歌。'
    },
    {
      title: 'SWEAT',
      youtubeId: 'eTvUZymLyGY',
      date: '2026.08.04',
      kind: '單曲三輯主打 M/V',
      note: '2026 年夏日熱力回歸單曲。'
    },
    {
      title: 'Lips Hips Kiss',
      youtubeId: '52IyDIMyejQ',
      date: '2025.06.09',
      kind: '迷你四輯主打 M/V',
      note: '迷你四輯《224》主打歌。'
    },
    {
      title: 'Get Loud',
      youtubeId: 'yXRlrix-pPk',
      date: '2024.10.15',
      kind: '迷你三輯主打 M/V',
      note: '《Lose Yourself》主打歌，收錄曲〈Igloo〉同步爆紅。'
    },
    {
      title: 'Bad News',
      youtubeId: 'U8A5sK5PRCI',
      date: '2023.11.08',
      kind: '迷你二輯主打 M/V',
      note: '《Born to Be XX》雙主打之一。'
    },
    {
      title: 'Shhh（쉿）',
      youtubeId: 'mIfpVrYIhvM',
      date: '2023.07.05',
      kind: '出道主打 M/V',
      note: '出道同名迷你一輯主打歌。'
    },
    {
      title: 'Sugarcoat (NATTY Solo)',
      youtubeId: 'NaIRQ5v0914',
      date: '2023.06.18',
      kind: '成員個人單曲 M/V',
      note: 'NATTY 個人 R&B 代表作，出道前即引發高度討論。'
    }
  ],

  variety: [
    {
      title: '「Who is She?」只有 KISS OF LIFE 才撐得起的女王氣場',
      youtubeId: 'T6f_SmLCPg0',
      show: '아이돌 인간극장',
      date: '2026.04.11',
      note: 'Who is she 時期出演偶像人間劇場'
    },
    {
      title: '〈Sticky〉Hot Girl 雙人組 JULIE × NATTY 熱門曲組曲',
      youtubeId: 'wZKZIGaaehQ',
      show: '아는 형님',
      date: '2024.11.02',
      note: 'JTBC 아는 형님 457 회'
    },
    {
      title: 'JULIE 莫名其妙變成地鐵反派（？）',
      youtubeId: 'BtkFQAk73Wk',
      show: '아는 형님',
      date: '2024.11.02',
      note: 'JTBC 아는 형님 趣事分享'
    },
    {
      title: 'JULIE 風格就是潮流！霸氣吃掉舞台的 JULIE & NATTY',
      youtubeId: 'ItMg3_9RASo',
      show: '아는 형님',
      date: '2024.11.02',
      note: 'JTBC 아는 형님 舞台精華'
    },
    {
      title: '不愧是經歷職！只看背影也炸裂舞台的 NATTY',
      youtubeId: 'hHGEpuEF2E0',
      show: '아는 형님',
      date: '2023.10.21',
      note: 'JTBC 아는 형님 新人時期出演'
    }
  ],

  varietyChannels: [
    'UCOHM2N1YQdb-cHWxJxwBMLQ', // 아는형님 Knowingbros
    'UCaKod3X1Tn4c7Ci0iUKcvzQ', // 런닝맨 SBS
    '@idolhumandocu'            // 아이돌 인간극장
  ],

  releases: [
    { date: '2023.07.05', title: 'KISS OF LIFE', type: '迷你一輯', note: '出道作，主打〈Shhh〉與 4 首個人單曲', youtubeId: 'mIfpVrYIhvM' },
    { date: '2023.11.08', title: 'Born to Be XX', type: '迷你二輯', note: '雙主打〈Bad News〉、〈Nobody Knows〉', youtubeId: 'U8A5sK5PRCI' },
    { date: '2024.04.03', title: 'Midas Touch', type: '單曲一輯', note: '主打〈Midas Touch〉', youtubeId: 'oKVYm8mIUdo' },
    { date: '2024.07.01', title: 'Sticky', type: '數位單曲', note: '夏日代表作，拿下音樂節目初一位', youtubeId: 'IajeQM00yfE' },
    { date: '2024.10.15', title: 'Lose Yourself', type: '迷你三輯', note: '主打〈Get Loud〉、話題收錄曲〈Igloo〉', youtubeId: 'yXRlrix-pPk' },
    { date: '2025.06.09', title: '224', type: '迷你四輯', note: '主打〈Lips Hips Kiss〉', youtubeId: '52IyDIMyejQ' },
    { date: '2025.11.05', title: 'Tokyo Mission Start', type: '日本迷你一輯', note: '日本正式出道作，主打〈Lucky〉', youtubeId: 'j6OqLm0lQ68' },
    { date: '2026.04.06', title: 'Who is she', type: '單曲二輯', note: '主打〈Who is she〉', youtubeId: 'ygYPwsjyCzQ' },
    { date: '2026.08.04', title: 'SWEAT', type: '單曲三輯', note: '主打〈SWEAT〉', youtubeId: 'eTvUZymLyGY' },
    { date: '2026.11.25', title: 'Greedy', type: '冬日數位單曲', note: '主打〈Greedy〉', youtubeId: '9AzCkUyVmdE' }
  ]
};
