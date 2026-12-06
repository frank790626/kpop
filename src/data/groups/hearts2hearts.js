/**
 * Hearts2Hearts 資料檔
 * 整理時間：2026-12（資料來自公開報導與官方社群，若官方有更新請直接修改本檔）
 * 欄位說明請見 src/data/groups/_template.js
 */
export default {
  id: 'hearts2hearts',
  order: 13,
  name: 'Hearts2Hearts',
  nameKo: '하츠투하츠',
  agency: 'SM Entertainment',
  country: '韓國',
  debut: '2025.02.24',
  debutNote: '出道單曲專輯《The Chase》，主打歌〈The Chase〉',
  fandom: 'S2U（하츄）',
  commonsCategory: 'Hearts2Hearts',
  // 主打 MV 多發布於 SMTOWN 頻道，每日更新時只收標題有提到 Hearts2Hearts 的影片
  mvChannel: 'UCdVD0MsYecQaIE5Ru-pOIQQ',
  sharedChannel: true,
  tagline: 'SM 娛樂時隔五年推出的八人女團，用真摯歌聲與世界心心相印。',

  theme: { accent: '#ff5c93', accent2: '#6c8cff' },

  intro: [
    'Hearts2Hearts（하츠투하츠，簡稱 H2H）是 SM Entertainment 於 2025 年推出的八人女子團體，也是進入「SM 3.0」時代後的首組女團，以及繼少女時代後人數最多的 SM 女團。成員由 CARMEN、JIWOO、YUHA、STELLA、JUUN、A-NA、IAN 與 YE-ON 組成，涵蓋韓國、印尼與加拿大背景。',
    '2025 年 2 月 24 日以首張單曲專輯《The Chase》正式出道，僅 15 天就在《THE SHOW》奪得音樂節目初一位，寫下 SM 旗下團體最快初一位紀錄；同年 6 月推出數位單曲〈STYLE〉、10 月發行首張迷你專輯《FOCUS》，橫掃 MAMA、MMA、HMA 等年底頒獎典禮新人獎。',
    '2026 年 2 月 20 日推出的數位單曲〈RUDE!〉因口白段落爆紅，成為團體首支韓國音源榜冠軍單曲，不僅在 YouTube 突破 1.6 億觀看、獲選 2026 韓國 YouTube 年度熱門歌曲第 1 名，更帶動 6 月發行的迷你二輯《Lemon Tang》創下雙白金銷量佳績。',
    '2026 年 8 月以日文單曲〈ICONIC HEART〉正式於日本出道並登上 Oricon 與 Billboard Japan 第 2 名；10 月與《傳說對決》10 週年合作推出全英文單曲〈Next Chapter〉，11 月在東京有明體育館完成兩天三萬人的日本首場單獨粉絲見面會「READY! S2U」。'
  ],

  facts: [
    { label: '出道日', value: '2025.02.24' },
    { label: '成員', value: '8 人' },
    { label: '官方粉絲名', value: 'S2U（하츄）' },
    { label: '所屬公司', value: 'SM Entertainment' }
  ],

  links: {
    instagram: 'https://www.instagram.com/hearts2hearts/',
    youtube: 'https://www.youtube.com/@hearts2hearts.official',
    x: 'https://x.com/Hearts2Hearts',
    tiktok: 'https://www.tiktok.com/@hearts2hearts'
  },

  // ─── 成員（依隊內年齡排序） ───────────────────────────────
  members: [
    {
      id: 'carmen',
      stageName: 'CARMEN',
      nameKo: '카르멘',
      nameEn: 'Nyoman Ayu Carmenita',
      birth: '2006.03.28',
      nationality: '印尼',
      roles: ['Main Vocalist'],
      color: '#ff9466',
      bio: '隊內最年長，來自印尼峇里島登巴薩，是 SM 娛樂第一位印尼籍出道偶像。清亮穩定的高音與親切真誠的舞台互動，讓她在海內外擁有極高人氣。',
      facts: ['隊內最年長', '印尼籍成員', 'Main Vocal']
    },
    {
      id: 'jiwoo',
      stageName: 'JIWOO',
      nameZh: '崔志宇',
      nameKo: '지우',
      nameEn: 'Choi Ji-woo',
      wiki: 'Choi Ji-woo (singer)',
      birth: '2006.09.07',
      nationality: '韓國',
      roles: ['隊長', 'Dancer', 'Vocalist'],
      color: '#ff5c93',
      bio: '隊長，首爾出身，小學時期即被 SM 星探發掘。沉穩細心的領導風格加上俐落的舞台表現，是帶領八人團隊凝聚向心力的重要核心。',
      facts: ['隊長', 'Dance Line']
    },
    {
      id: 'yuha',
      stageName: 'YUHA',
      nameZh: '柳하람',
      nameKo: '유하',
      nameEn: 'Yu Ha-ram',
      birth: '2007.04.12',
      nationality: '韓國',
      roles: ['Main Vocalist', 'Dancer'],
      color: '#7aa2ff',
      bio: '江原道原州市出身，同樣在小學時期就被 SM 街頭發掘。兼具細膩歌聲與俐落舞技的全能型成員，也常展現彈奏鋼琴的音樂才華。',
      facts: ['Vocal Line', '鋼琴']
    },
    {
      id: 'stella',
      stageName: 'STELLA',
      nameZh: '金多絢',
      nameKo: '스텔라',
      nameEn: 'Kim Da-hyun',
      birth: '2007.06.18',
      nationality: '韓國／加拿大',
      roles: ['Vocalist'],
      color: '#5eead4',
      bio: '擁有韓國與加拿大雙重國籍，蔚山出身並曾在加拿大成長。流利的英語能力與溫暖具故事感的嗓音，為團體國際舞台與歌曲增添亮點。',
      facts: ['韓加雙籍', 'Vocal Line']
    },
    {
      id: 'juun',
      stageName: 'JUUN',
      nameZh: '金主恩',
      nameKo: '주은',
      nameEn: 'Kim Ju-eun',
      birth: '2008.12.03',
      nationality: '韓國',
      roles: ['Main Dancer', 'Rapper'],
      color: '#b48cff',
      bio: '京畿道利川市出身，主舞擔當。極具力道與精準度的舞蹈控制力，是 Hearts2Hearts 刀群舞舞台最具代表性的支柱之一。',
      facts: ['Main Dancer', '刀群舞核心']
    },
    {
      id: 'a-na',
      stageName: 'A-NA',
      nameZh: '盧惟娜',
      nameKo: '에이나',
      nameEn: 'Noh Yu-na',
      birth: '2008.12.20',
      nationality: '韓國',
      roles: ['Visual', 'Vocalist', 'Dancer'],
      color: '#ffd166',
      bio: '京畿道龍仁市出身，以出眾的外貌與清新的舞台氣場備受矚目。私下個性活潑率真，與成員間的搞笑互動經常成為團綜名場面。',
      facts: ['Visual', '氛圍擔當']
    },
    {
      id: 'ian',
      stageName: 'IAN',
      nameZh: '鄭以安',
      nameKo: '이안',
      nameEn: 'Jeong Lee-an',
      birth: '2009.10.09',
      nationality: '韓國',
      roles: ['Center', 'Vocalist', 'Dancer'],
      color: '#ff7eb6',
      bio: '首爾出身，隊內 Center 擔當。憑藉強烈的鏡頭表現力與話題短影音挑戰走紅，在《認識的哥哥》等綜藝節目也展現十足綜藝感。',
      facts: ['Center', '話題製造機']
    },
    {
      id: 'ye-on',
      stageName: 'YE-ON',
      nameZh: '金奈延',
      nameKo: '예온',
      nameEn: 'Kim Na-yeon',
      birth: '2010.04.19',
      nationality: '韓國',
      roles: ['忙內', 'Vocalist'],
      color: '#8ce99a',
      bio: '慶尚南道梁山市出身的隊內忙內，小學六年級透過 Instagram 私訊試鏡進入 SM。從小學習聲樂，清澈透明的嗓音深受姊姊們與粉絲疼愛。',
      facts: ['忙內', 'Vocal Line']
    }
  ],

  videos: [
    {
      title: 'RUDE!',
      youtubeId: 'F7sGJVUrkjQ',
      date: '2026.02.20',
      kind: '數位單曲 M/V',
      badge: '破 1.6 億觀看',
      note: '2026 韓國 YouTube 年度熱門歌曲第 1 名，團體首支韓國音源榜冠軍單曲。'
    },
    {
      title: 'STYLE',
      youtubeId: 'n7kFRxFIPrI',
      date: '2025.06.18',
      kind: '數位單曲 M/V',
      badge: '破 8000 萬觀看',
      note: '輕快復古舞曲風格，展現八人八色的青春活力。'
    },
    {
      title: 'FOCUS',
      youtubeId: 'Ur7aK4FvK-U',
      date: '2025.10.20',
      kind: '迷你一輯主打 M/V',
      badge: '破 6000 萬觀看',
      note: '首張迷你專輯《FOCUS》同名主打歌。'
    },
    {
      title: 'The Chase',
      youtubeId: 'kxUA2wwYiME',
      date: '2025.02.24',
      kind: '出道主打 M/V',
      badge: '出道 15 天奪冠',
      note: '出道單曲專輯同名主打，創下 SM 旗下團體最快音樂節目初一位紀錄。'
    },
    {
      title: 'Lemon Tang',
      youtubeId: '1VqxWNwgf5Q',
      date: '2026.06.22',
      kind: '迷你二輯主打 M/V',
      note: '第二張迷你專輯《Lemon Tang》同名主打歌，專輯銷量突破雙白金。'
    },
    {
      title: 'Pretty Please',
      youtubeId: 'ufwB9Uja_wM',
      date: '2025.09.24',
      kind: '先行曲 M/V',
      note: '迷你一輯《FOCUS》先行曲，並作為《寶可夢傳說 Z-A》韓國宣傳曲。'
    },
    {
      title: 'ICONIC HEART',
      youtubeId: 'chl0R8C4NJ8',
      date: '2026.08.10',
      kind: '日本出道單曲 M/V',
      note: '首張日本單曲，登上 Oricon 與 Billboard Japan Hot 100 第 2 名。'
    },
    {
      title: 'Next Chapter',
      youtubeId: 'lu9GinsuyUQ',
      date: '2026.10.16',
      kind: '合作單曲 M/V',
      note: '《傳說對決》10 週年紀念合作曲，團體首支全英文單曲。'
    },
    {
      title: 'Moonride',
      youtubeId: 'gNUMxMuxH20',
      date: '2026.09.09',
      kind: '特別單曲 M/V',
      note: '2026 年秋季公開的夢幻感性單曲。'
    },
    {
      title: 'Butterflies',
      youtubeId: 'hJ9Wp3PO3c8',
      date: '2025.03.08',
      kind: '出道單曲收錄曲 M/V',
      note: '出道單曲專輯《The Chase》收錄曲。'
    }
  ],

  variety: [
    {
      title: '「不知道嗎？去感受吧」席捲榜單的 5 代女團 Hearts2Hearts 活躍集錦',
      youtubeId: 'EvHDZZP3LPQ',
      show: '아는 형님',
      date: '2026.03.14',
      note: 'JTBC 아는 형님 520 회精華'
    },
    {
      title: '這就是 H2H Center！3 秒綁出丸子頭的 IAN',
      youtubeId: 'twWBvJdET3A',
      show: '아는 형님',
      date: '2026.03.14',
      note: 'JTBC 아는 형님 話題片段'
    },
    {
      title: '快感炸裂的刀群舞！Hearts2Hearts 舞蹈組曲',
      youtubeId: 'ksgTSVUslTs',
      show: '아는 형님',
      date: '2026.03.14',
      note: '아는 형님 520 회特別舞台'
    },
    {
      title: '準備吃掉 K-POP 的 Hearts2Hearts 後輩團登場（？）',
      youtubeId: 'iuSOehwZKMA',
      show: '아이돌 인간극장',
      date: '2026.06.25',
      note: 'Lemon Tang 時期出演偶像人間劇場'
    },
    {
      title: '職業偶像 Hearts2Hearts 教你如何控制頭髮',
      youtubeId: 'VOcXrGqE1do',
      show: '아이돌 인간극장',
      date: '2025.10.25',
      note: 'FOCUS 時期出演偶像人間劇場'
    },
    {
      title: '在維基搜尋「Hearts2Hearts」後嚇一跳的新人們',
      youtubeId: 'tUOESvUHIuA',
      show: '아이돌 인간극장',
      date: '2025.03.01',
      note: '出道初登場紀念'
    }
  ],

  varietyChannels: [
    'UCOHM2N1YQdb-cHWxJxwBMLQ', // 아는형님 Knowingbros
    'UCaKod3X1Tn4c7Ci0iUKcvzQ', // 런닝맨 SBS
    '@idolhumandocu'            // 아이돌 인간극장
  ],

  releases: [
    { date: '2025.02.24', title: 'The Chase', type: '單曲一輯', note: '出道作，主打〈The Chase〉、收錄〈Butterflies〉', youtubeId: 'kxUA2wwYiME' },
    { date: '2025.06.18', title: 'STYLE', type: '數位單曲', note: '夏日清新舞曲', youtubeId: 'n7kFRxFIPrI' },
    { date: '2025.09.24', title: 'Pretty Please', type: '先行單曲', note: '迷你一輯先行曲', youtubeId: 'ufwB9Uja_wM' },
    { date: '2025.10.20', title: 'FOCUS', type: '迷你一輯', note: '主打〈FOCUS〉，KMCA 白金認證', youtubeId: 'Ur7aK4FvK-U' },
    { date: '2026.02.20', title: 'RUDE!', type: '數位單曲', note: '首支韓國音源榜冠軍曲，YouTube 年度歌曲第 1 名', youtubeId: 'F7sGJVUrkjQ' },
    { date: '2026.06.22', title: 'Lemon Tang', type: '迷你二輯', note: '主打〈Lemon Tang〉，KMCA 雙白金認證', youtubeId: '1VqxWNwgf5Q' },
    { date: '2026.08.12', title: 'ICONIC HEART', type: '日本單曲一輯', note: '日本正式出道作，Oricon 單曲榜第 2 名', youtubeId: 'chl0R8C4NJ8' },
    { date: '2026.09.09', title: 'Moonride', type: '特別單曲', note: '秋季特別企劃單曲', youtubeId: 'gNUMxMuxH20' },
    { date: '2026.10.16', title: 'Next Chapter', type: '合作單曲', note: '《傳說對決》10 週年全英文合作曲', youtubeId: 'lu9GinsuyUQ' }
  ]
};
