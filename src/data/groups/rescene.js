/**
 * RESCENE 資料檔
 * 整理時間：2026-12（資料來自公開報導與官方社群，若官方有更新請直接修改本檔）
 * 欄位說明請見 src/data/groups/_template.js
 */
export default {
  id: 'rescene',
  order: 12,
  name: 'RESCENE',
  nameKo: '리센느',
  agency: 'THE MUZE Entertainment',
  country: '韓國',
  debut: '2024.03.26',
  debutNote: '出道單曲專輯《Re:Scene》，主打歌〈UhUh〉',
  fandom: 'REMINE（리마인）',
  commonsCategory: 'Rescene',
  tagline: '結合 "Re"、"Scene" 與 "Scent"，透過香氣喚起記憶場景的五人女團。',

  theme: { accent: '#e879c5', accent2: '#5eead4' },

  intro: [
    'RESCENE（리센느）是 THE MUZE Entertainment 於 2024 年推出的五人女團，由 WONI、LIV、MINAMI、MAY 與 ZENA 組成。團名結合 "Re"、"Scene" 與 "Scent"，概念是「透過香氣重新喚起某個瞬間的場景」，每張作品都對應一種專屬香調。',
    '2024 年 2 月先以先行單曲〈YoYo〉亮相、3 月 26 日以單曲專輯《Re:Scene》主打〈UhUh〉正式出道；同年 8 月迷你一輯《SCENEDROME》主打〈LOVE ATTACK〉入選葛萊美「2024 年度 10 首必聽 K-POP」，2025 年接連推出《Glow Up》、《Dearest》（主打〈Deja Vu〉）與《lip bomb》（主打〈Bloom〉），以細膩清新的音樂品質累積好口碑。',
    '2026 年 5 月，隊長 WONI 的個人 YouTube 頻道企劃與 MINAMI 的「巨濟～雅虎！（거제 야호）」迷因爆紅，讓 2024 年作品〈LOVE ATTACK〉掀起現象級逆襲，帶動全團人氣暴漲並接連受邀擔任巨濟、水原、慶州、高陽等城市宣傳大使。7 月以翻唱 KARA 的特別單曲〈Pretty Girl〉在《THE SHOW》奪下出道首冠，〈LOVE ATTACK〉更在發行近兩年後奪下《人氣歌謠》冠軍並登上 2026 韓國 YouTube 年度熱門歌曲第 3 名。',
    '2026 年 11 月 3 日發行迷你四輯《PULSE》，主打歌〈With〉橫掃音源榜與音樂節目多冠，並於年底各大頒獎典禮（KGMA、MMA、MAMA、TMA）收穫多項大獎，成為 2026 年最具代表性的逆襲奇蹟女團。'
  ],

  facts: [
    { label: '出道日', value: '2024.03.26' },
    { label: '成員', value: '5 人' },
    { label: '官方粉絲名', value: 'REMINE' },
    { label: '所屬公司', value: 'THE MUZE Entertainment' }
  ],

  links: {
    instagram: 'https://www.instagram.com/rescene_official/',
    youtube: 'https://www.youtube.com/@RESCENE_official',
    x: 'https://x.com/RESCENEofficial',
    tiktok: 'https://www.tiktok.com/@rescene_official'
  },

  // ─── 成員（依隊內年齡排序） ───────────────────────────────
  members: [
    {
      id: 'woni',
      stageName: 'WONI',
      nameZh: '鄭沅乁',
      nameKo: '원이',
      nameEn: 'Jeong Won-i',
      birth: '2004.05.25',
      nationality: '韓國',
      roles: ['隊長', 'Main Rapper', 'Vocalist'],
      color: '#e879c5',
      bio: '隊長兼隊內最年長，慶尚南道巨濟市出身。2026 年以個人 YouTube 頻道《안녕하세요 원이입니다 잘부탁드립니다》真誠自然的日常與家鄉企劃爆紅，成為帶動團體全面逆襲的關鍵推手。',
      facts: ['隊長', '隊內最年長', '巨濟市出身']
    },
    {
      id: 'liv',
      stageName: 'LIV',
      nameZh: '陳京誾',
      nameKo: '리브',
      nameEn: 'Jin Kyung-eun',
      birth: '2006.10.11',
      nationality: '韓國',
      roles: ['Lead Vocalist'],
      color: '#7aa2ff',
      bio: '領唱擔當，京畿道水原市出身。清澈穩定的音色搭配從容優雅的氣質，在舞台與畫報中展現沉靜脫俗的存在感。',
      facts: ['Vocal Line', '水原市出身']
    },
    {
      id: 'minami',
      stageName: 'MINAMI',
      nameZh: '伊藤南美',
      nameKo: '미나미',
      nameEn: 'Ito Minami',
      birth: '2006.11.29',
      nationality: '日本',
      roles: ['Main Vocalist', 'Lead Dancer'],
      color: '#ff9466',
      bio: '隊內唯一的日本籍成員，千葉縣出身，曾參加 MBC 選秀《放學後的心動》闖進決賽。歌唱實力與流利韓語備受肯定，2026 年以辣妹造型喊出「巨濟～雅虎！（거제 야호）」成為紅遍韓國的經典迷因。',
      facts: ['日本籍成員', 'Main Vocal', '《放學後的心動》出身']
    },
    {
      id: 'may',
      stageName: 'MAY',
      nameZh: '李睿彬',
      nameKo: '메이',
      nameEn: 'Lee Ye-vin',
      birth: '2008.08.19',
      nationality: '韓國',
      roles: ['Vocalist'],
      color: '#5eead4',
      bio: '副唱擔當，京畿道高陽市出身。甜美細膩的聲線與溫暖開朗的個性，為 RESCENE 帶有香氣概念的歌曲增添柔和夢幻的層次。',
      facts: ['Vocal Line', '高陽市出身']
    },
    {
      id: 'zena',
      stageName: 'ZENA',
      nameZh: '金柯咏',
      nameKo: '제나',
      nameEn: 'Kim Ga-young',
      birth: '2008.11.27',
      nationality: '韓國',
      roles: ['Main Dancer', 'Lead Rapper', 'Visual', '忙內'],
      color: '#b48cff',
      bio: '忙內兼主舞與門面，慶尚北道慶州市出身。曾參加《青春明星》並擔任虛擬女團 MAVE: 的視覺模特兒，以俐落舞姿與率直的方言反差魅力圈粉無數。',
      facts: ['忙內', 'Main Dancer', '慶州市出身']
    }
  ],

  videos: [
    {
      title: 'LOVE ATTACK',
      youtubeId: '9XttLI0oH0I',
      date: '2024.08.27',
      kind: '迷你一輯主打 M/V',
      badge: '2026 逆襲神曲',
      note: '入選葛萊美 2024 年度 10 大 K-POP，2026 年逆襲奪下《人氣歌謠》冠軍。'
    },
    {
      title: 'With',
      youtubeId: 'pey3E47eSc8',
      date: '2026.11.03',
      kind: '迷你四輯主打 M/V',
      badge: '破 3000 萬觀看',
      note: '《PULSE》主打歌，橫掃音源榜與音樂節目多冠。'
    },
    {
      title: 'Pretty Girl',
      youtubeId: 'qZlu2j2SiBA',
      date: '2026.07.08',
      kind: 'Special Video',
      badge: '出道首冠',
      note: '翻唱 KARA 經典名曲，為團體拿下出道以來首座音樂節目冠軍。'
    },
    {
      title: 'Bloom',
      youtubeId: 'MC6-82GRK5I',
      date: '2025.11.25',
      kind: '迷你三輯主打 M/V',
      note: '《lip bomb》主打歌。'
    },
    {
      title: 'Deja Vu',
      youtubeId: 'ZbO9PBdFRdc',
      date: '2025.07.02',
      kind: '單曲二輯主打 M/V',
      note: '《Dearest》主打歌，以懷舊清甜的旋律深受樂迷喜愛。'
    },
    {
      title: 'Runaway',
      youtubeId: 'rsZwrTNklos',
      date: '2026.04.08',
      kind: '數位單曲 M/V',
      note: '首張數位單曲，展現更開闊清亮的曲風。'
    },
    {
      title: 'Heart Drop',
      youtubeId: 'ByX8EZq8500',
      date: '2025.11.06',
      kind: '先行曲 M/V',
      note: '迷你三輯《lip bomb》先行曲。'
    },
    {
      title: 'Glow Up',
      youtubeId: 'h0xUtrb_JBc',
      date: '2025.02.05',
      kind: '迷你二輯主打 M/V',
      note: '以肥皂香氣為概念，入選 Billboard 2025 上半年最佳 K-POP 歌曲。'
    },
    {
      title: 'Pinball',
      youtubeId: 'B8JJ8RNM-60',
      date: '2024.09.21',
      kind: '迷你一輯雙主打 M/V',
      note: '《SCENEDROME》雙主打之一。'
    },
    {
      title: 'UhUh',
      youtubeId: 'zpSejlkSXLA',
      date: '2024.03.26',
      kind: '出道主打 M/V',
      note: '出道單曲專輯《Re:Scene》主打歌。'
    }
  ],

  variety: [
    {
      title: '逆襲後搬進 99 坪新宿舍的幕後故事',
      youtubeId: 'V4_E2h4lZaY',
      show: '아는 형님',
      date: '2026.08.11',
      note: 'JTBC 아는 형님 分享逆襲前後的宿舍趣事'
    },
    {
      title: '〈Pretty Girl〉回歸舞台編舞劇透（Feat. 辣妹）',
      youtubeId: 'CjDe2nePzm0',
      show: '아는 형님',
      date: '2026.07.08',
      note: 'JTBC 아는 형님 260620 放送'
    },
    {
      title: '巨濟偶像轉學生 WONI 精華合輯',
      youtubeId: 'P0LNFoDtf74',
      show: '아는 형님',
      date: '2026.06.24',
      note: 'WONI 與 MINAMI 出演 아는 형님'
    },
    {
      title: '從泡沫時代辣妹媽媽傳授的 MINAMI 絕招',
      youtubeId: 'xTf6dmFwinA',
      show: '아는 형님',
      date: '2026.06.20',
      note: 'JTBC 아는 형님 260620 放送'
    }
  ],

  varietyChannels: [
    'UCOHM2N1YQdb-cHWxJxwBMLQ', // 아는형님 Knowingbros
    'UCaKod3X1Tn4c7Ci0iUKcvzQ', // 런닝맨 SBS
    '@idolhumandocu'            // 아이돌 인간극장
  ],

  releases: [
    { date: '2024.02.29', title: 'YoYo', type: '出道先行單曲', note: '收錄於首張單曲專輯《Re:Scene》', youtubeId: 'uDYy2UyO1X4' },
    { date: '2024.03.26', title: 'Re:Scene', type: '單曲一輯', note: '出道作，主打〈UhUh〉', youtubeId: 'zpSejlkSXLA' },
    { date: '2024.08.27', title: 'SCENEDROME', type: '迷你一輯', note: '雙主打〈LOVE ATTACK〉、〈Pinball〉', youtubeId: '9XttLI0oH0I' },
    { date: '2025.02.05', title: 'Glow Up', type: '迷你二輯', note: '主打〈Glow Up〉，肥皂香主題', youtubeId: 'h0xUtrb_JBc' },
    { date: '2025.07.02', title: 'Dearest', type: '單曲二輯', note: '主打〈Deja Vu〉，收錄〈Mood〉', youtubeId: 'ZbO9PBdFRdc' },
    { date: '2025.11.25', title: 'lip bomb', type: '迷你三輯', note: '主打〈Bloom〉、先行曲〈Heart Drop〉', youtubeId: 'MC6-82GRK5I' },
    { date: '2026.04.08', title: 'Runaway', type: '數位單曲', note: '首張數位單曲', youtubeId: 'rsZwrTNklos' },
    { date: '2026.07.08', title: 'Pretty Girl', type: '特別單曲', note: '翻唱 KARA 經典曲，拿下音樂節目首冠', youtubeId: 'qZlu2j2SiBA' },
    { date: '2026.11.03', title: 'PULSE', type: '迷你四輯', note: '主打〈With〉，音源與音樂節目多冠', youtubeId: 'pey3E47eSc8' }
  ]
};
