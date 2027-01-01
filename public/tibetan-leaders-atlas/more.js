/* Second tranche for the atlas: further tulkus, throne-holders, abbots and khenpos.
   Loaded after data.js; adds places and leaders to window.ATLAS.
   Same rules as data.js. v = 1 when checked against 2025-26 sources, else 0.
   Entries here carry a title and monastery in three languages; a note only where it matters. */
(function () {
  var A = window.ATLAS;
  if (!A) return;

  function tri(a) { return a ? { bo: a[0], zh: a[1], en: a[2] } : null; }
  function P(id, lat, lon, cn, kind, n, r) {
    A.places[id] = { lat: lat, lon: lon, cn: cn, kind: kind, n: tri(n), r: r };
  }
  var R = {
    hp: A.places.dharamsala.r, uk: A.places.dehradun.r, sk: A.places.ralang.r, wb: A.places.jaigaon.r,
    bt: A.places.thimphu.r, xz: A.places.lhasa.r, sc: A.places.larung.r, qh: A.places.kumbum.r,
    ld: { bo: 'རྒྱ་གར། ལ་དྭགས།', zh: '印度 · 拉达克', en: 'Ladakh, India' },
    fr: { bo: 'ཕ་རན་སི།', zh: '法国', en: 'France' },
    gb: { bo: 'དབྱིན་ཇི།', zh: '英国 · 苏格兰', en: 'Scotland, UK' },
    ca: { bo: 'ཁེ་ན་ཌ།', zh: '加拿大', en: 'Canada' },
    wa: { bo: 'ཨ་རི།', zh: '美国 · 华盛顿州', en: 'Washington, USA' },
    co: { bo: 'ཨ་རི།', zh: '美国 · 科罗拉多州', en: 'Colorado, USA' },
    az: { bo: 'ཨ་རི།', zh: '美国 · 亚利桑那州', en: 'Arizona, USA' },
    cal: { bo: 'ཨ་རི།', zh: '美国 · 加利福尼亚州', en: 'California, USA' },
    ny: { bo: 'ཨ་རི།', zh: '美国 · 纽约州', en: 'New York, USA' },
    va: { bo: 'ཨ་རི།', zh: '美国 · 弗吉尼亚州', en: 'Virginia, USA' },
    yn: { bo: 'ཡུན་ནན་ཞིང་ཆེན།', zh: '中国 · 云南省', en: 'Yunnan, China' }
  };

  /* bases */
  P('mussoorie', 30.46, 78.07, false, 'res', ['མ་སུ་རི།', '穆索里', 'Mussoorie'], R.uk);
  P('bir', 32.04, 76.72, false, 'res', ['བིར།', '比尔', 'Bir'], R.hp);
  P('tashijong', 32.06, 76.63, false, 'res', ['བཀྲ་ཤིས་ལྗོངས།', '扎西炯', 'Tashi Jong'], R.hp);
  P('leh', 34.15, 77.58, false, 'res', ['གླེ།', '列城', 'Leh'], R.ld);
  P('kaza', 32.3, 78.01, false, 'res', ['སྤི་ཏི།', '斯比提', 'Spiti'], R.hp);
  P('gangtok', 27.33, 88.61, false, 'res', ['སྒང་ཏོག', '甘托克', 'Gangtok'], R.sk);
  P('darjeeling', 27.04, 88.26, false, 'res', ['རྡོ་རྗེ་གླིང་།', '大吉岭', 'Darjeeling'], R.wb);
  P('mirik', 26.89, 88.19, false, 'res', ['མི་རིག', '米里克', 'Mirik'], R.wb);
  P('gangtey', 27.47, 90.17, false, 'res', ['སྒང་སྟེང་།', '岗提', 'Gangtey'], R.bt);
  P('bumthang', 27.55, 90.75, false, 'res', ['བུམ་ཐང་།', '布姆唐', 'Bumthang'], R.bt);
  P('rangjung', 27.36, 91.65, false, 'res', ['རང་འབྱུང་།', '让琼', 'Rangjung'], R.bt);
  P('dordogne', 45.03, 1.03, false, 'res', ['ཌོར་ཌོན།', '多尔多涅', 'Dordogne'], R.fr);
  P('samyeling', 55.29, -3.19, false, 'res', ['བསམ་ཡས་གླིང་།', '桑耶林', 'Samye Ling'], R.gb);
  P('vancouver', 49.17, -123.14, false, 'res', ['ཝེན་ཀུ་ཝར།', '温哥华', 'Vancouver'], R.ca);
  P('seattle', 47.61, -122.33, false, 'res', ['སི་ཨེ་ཊལ།', '西雅图', 'Seattle'], R.wa);
  P('crestone', 37.99, -105.7, false, 'res', ['ཀེ་རེ་སི་ཊོན།', '克雷斯通', 'Crestone'], R.co);
  P('chinovalley', 34.76, -112.45, false, 'res', ['ཅི་ནོ་ཝེ་ལི།', '奇诺谷', 'Chino Valley'], R.az);
  P('berkeley', 37.87, -122.27, false, 'res', ['བྷར་ཀི་ལི།', '伯克利', 'Berkeley'], R.cal);
  P('sidneycenter', 42.27, -75.27, false, 'res', ['པདྨ་བསམ་ཡས་གླིང་།', '莲花桑耶林', 'Padma Samye Ling'], R.ny);
  P('shipman', 37.72, -78.83, false, 'res', ['ལིག་མིན་ཆ།', '施普曼', 'Shipman'], R.va);
  P('nagqu', 31.48, 92.05, true, 'res', ['ནག་ཆུ།', '那曲', 'Nagqu'], R.xz);
  P('reting', 30.31, 91.51, true, 'res', ['རྭ་སྒྲེང་།', '热振寺', 'Reting'], R.xz);
  P('litang', 30.0, 100.27, true, 'res', ['ལི་ཐང་།', '理塘', 'Litang'], R.sc);
  P('yarchen', 31.35, 99.03, true, 'res', ['ཡ་ཆེན་སྒར།', '亚青寺', 'Yarchen Gar'], R.sc);
  P('yilhung', 31.88, 99.2, true, 'res', ['ཡིད་ལྷུང་།', '玉隆阔（德格）', 'Yilhung, Derge'], R.sc);
  P('lijiang', 26.87, 100.23, true, 'res', ['འཇང་ས་ཐམ།', '丽江', 'Lijiang'], R.yn);
  /* mother seats */
  P('dzongsar', 31.5, 99.0, true, 'seat', ['རྫོང་གསར།', '宗萨寺', 'Dzongsar'], R.sc);
  P('kirti', 32.9, 101.7, true, 'seat', ['རྔ་བ་ཀིརྟི་དགོན།', '阿坝格尔登寺', 'Kirti Gompa, Ngawa'], R.sc);
  P('zurmang', 32.3, 97.2, true, 'seat', ['ཟུར་མང་།', '苏莽寺', 'Zurmang'], R.qh);

  var NAMDROLING = ['རྣམ་གྲོལ་གླིང་།', '南卓林寺', 'Namdroling Monastery'];
  var LARUNG = ['བླ་རུང་ལྔ་རིག་ནང་བསྟན་སློབ་གླིང་།', '喇荣五明佛学院', 'Larung Five Sciences Buddhist Academy'];
  var SERAMEY = ['སེ་ར་སྨད་གྲྭ་ཚང་།', '色拉寺麦扎仓', 'Sera Mey'];
  var TWO = ' (ངོས་འཛིན་ཐོབ་པ་གཉིས་ཀྱི་ཡ་གྱལ།)';
  function W(page) { return { t: 'Wikipedia', u: 'https://en.wikipedia.org/wiki/' + page }; }
  function RW(page) { return { t: 'Rigpa Wiki', u: 'https://www.rigpawiki.org/index.php?title=' + page }; }
  var BAC = { t: '中国佛协第十一次代表会议 (2025-12)', u: 'https://fjhnw.com/show/?81-93-1685.html=' };
  var BAC10 = { t: '维基百科：中国佛教协会', u: 'https://zh.wikipedia.org/wiki/中国佛教协会' };
  var NGAMCHO = { t: 'tibetoffice.org (Dec 2025)', u: 'https://tibetoffice.org/?p=10012' };

  /* id, school, base, seats, born, v, name, title, monastery, note, sources, extra */
  function L(id, s, p, seats, b, v, n, t, m, note, src, extra) {
    var o = { id: id, s: s, p: p, seats: seats || [], b: b, v: v, n: tri(n), t: tri(t), m: tri(m), src: src || [] };
    if (note) o.note = tri(note);
    if (extra) { for (var k in extra) o[k] = extra[k]; }
    A.leaders.push(o);
  }

  /* ---------- Nyingma ---------- */
  L('penor_yangsi', 'ny', 'bylakuppe', ['palyul'], null, 0,
    ['པད་ནོར་ཡང་སྲིད་རིན་པོ་ཆེ།', '贝诺法王转世仁波切', 'Penor Yangsi Rinpoche'],
    ['གྲུབ་དབང་པདྨ་ནོར་བུ་སྐུ་ཕྲེང་བཞི་པ།', '第四世竹旺贝玛诺布', '4th Drubwang Pema Norbu'], NAMDROLING,
    ['༢༠༡༤ ལོའི་ཟླ་ ༧ ཚེས་ ༣༡ ཉིན་ཁྲི་འདོན་གནང་།', '2014年7月31日坐床。', 'Enthroned on 31 July 2014.'], [W('Penor_Rinpoche')]);
  L('gyangkhang', 'ny', 'bylakuppe', [], null, 0,
    ['རྒྱང་ཁང་མཁན་སྤྲུལ་རིན་པོ་ཆེ།', '江康堪祖仁波切', 'Gyangkhang Khentrul Rinpoche'],
    ['པད་ནོར་རིན་པོ་ཆེའི་ཐུགས་སྲས། རྣམ་གྲོལ་གླིང་གི་འགོ་འཛིན།', '贝诺法王心子；南卓林寺主要负责人之一', 'Heart-son of Penor Rinpoche; one of the heads of Namdroling'], NAMDROLING, null, [W('Penor_Rinpoche')]);
  L('mugsang', 'ny', 'bylakuppe', [], null, 0,
    ['རྨུགས་སངས་སྐུ་ཆེན་རིན་པོ་ཆེ།', '穆松古千仁波切', 'Mugsang Kuchen Rinpoche'],
    ['པད་ནོར་རིན་པོ་ཆེའི་ཐུགས་སྲས། རྣམ་གྲོལ་གླིང་གི་འགོ་འཛིན།', '贝诺法王心子；南卓林寺主要负责人之一', 'Heart-son of Penor Rinpoche; one of the heads of Namdroling'], NAMDROLING, null, [W('Penor_Rinpoche')]);
  L('pema_sherab', 'ny', 'bylakuppe', [], 1936, 1,
    ['མཁན་ཆེན་པདྨ་ཤེས་རབ།', '堪钦贝玛谢拉', 'Khenchen Pema Sherab'],
    ['རྣམ་གྲོལ་གླིང་སྔ་འགྱུར་མཐོ་སློབ་ཀྱི་མཁན་ཆེན།', '南卓林宁玛高级佛学院三大堪钦之一', 'One of the three senior khenchens of the Namdroling shedra'], NAMDROLING, null, [RW('Khenchen_Pema_Sherab')]);
  L('namdrol', 'ny', 'bylakuppe', [], 1953, 0,
    ['མཁན་ཆེན་རྣམ་གྲོལ་ཚེ་རིང་།', '堪钦南卓', 'Khenchen Namdrol Tsering'],
    ['རྣམ་གྲོལ་གླིང་སྔ་འགྱུར་མཐོ་སློབ་ཀྱི་མཁན་ཆེན།', '南卓林宁玛高级佛学院三大堪钦之一', 'One of the three senior khenchens of the Namdroling shedra'], NAMDROLING, null, [W('Penor_Rinpoche')]);
  L('tsewang_gyatso', 'ny', 'bylakuppe', [], 1954, 0,
    ['མཁན་ཆེན་ཚེ་དབང་རྒྱ་མཚོ།', '堪钦才旺嘉措', 'Khenchen Tsewang Gyatso'],
    ['རྣམ་གྲོལ་གླིང་སྔ་འགྱུར་མཐོ་སློབ་ཀྱི་མཁན་ཆེན།', '南卓林宁玛高级佛学院三大堪钦之一', 'One of the three senior khenchens of the Namdroling shedra'], NAMDROLING, null, [W('Penor_Rinpoche')]);
  L('khandro', 'ny', 'mussoorie', ['mindrolling'], 1967, 1,
    ['སྨིན་གླིང་རྗེ་བཙུན་མཁའ་འགྲོ་རིན་པོ་ཆེ།', '敏林杰尊康卓仁波切', 'Mindrolling Jetsün Khandro Rinpoche'],
    ['སྨིན་གླིང་ཁྲི་ཆེན་སྐུ་ཕྲེང་བཅུ་གཅིག་པའི་སྲས་མོ། བསམ་གཏན་རྩེའི་སྲོལ་འབྱེད།', '第十一世敏珠林赤钦之女；桑丹泽闭关中心创办人', 'Daughter of the 11th Mindrolling Trichen; founder of Samten Tse'],
    ['བསམ་གཏན་རྩེ།', '桑丹泽闭关中心', 'Samten Tse Retreat Centre'], null, [W('Khandro_Rinpoche')]);
  L('dilgo_yangsi', 'ny', 'kathmandu', ['shechen'], 1993, 0,
    ['དིལ་མགོ་མཁྱེན་བརྩེ་ཡང་སྲིད་རིན་པོ་ཆེ།', '顶果钦哲扬希仁波切', 'Dilgo Khyentse Yangsi Rinpoche'],
    ['དིལ་མགོ་མཁྱེན་བརྩེའི་ཡང་སྲིད། ཨོ་རྒྱན་བསྟན་འཛིན་འཇིགས་མེད་ལྷུན་གྲུབ།', '顶果钦哲法王转世·邬金丹增吉美伦珠', 'Reincarnation of Dilgo Khyentse; Ugyen Tenzin Jigme Lhundrup'],
    ['ཞེ་ཆེན་བསྟན་གཉིས་དར་རྒྱས་གླིང་།', '雪谦寺（博达）', 'Shechen Monastery, Boudha'],
    ['བལ་ཡུལ་དང་འབྲུག་ཡུལ་གཉིས་སུ་བཞུགས།', '往来于尼泊尔与不丹。', 'Divides his time between Nepal and Bhutan.'], []);
  L('chokyi_nyima', 'ny', 'kathmandu', [], 1951, 1,
    ['ཆོས་ཀྱི་ཉི་མ་རིན་པོ་ཆེ།', '确吉尼玛仁波切', 'Chökyi Nyima Rinpoche'],
    ['བཀའ་རྙིང་བཤད་སྒྲུབ་གླིང་གི་མཁན་པོ།', '噶宁谢珠林寺住持', 'Abbot of Ka-Nying Shedrub Ling'],
    ['བཀའ་རྙིང་བཤད་སྒྲུབ་གླིང་།', '噶宁谢珠林寺（博达）', 'Ka-Nying Shedrub Ling, Boudha'], null, [W('Chökyi_Nyima_Rinpoche')]);
  L('neten_chokling', 'ny', 'bir', [], 1973, 1,
    ['གནས་བརྟན་མཆོག་གླིང་རིན་པོ་ཆེ།', '乃旦秋林仁波切', 'Neten Chokling Rinpoche'],
    ['གནས་བརྟན་མཆོག་གླིང་སྐུ་ཕྲེང་བཞི་པ།', '第四世乃旦秋林', '4th Neten Chokling'],
    ['པདྨ་ཨེ་ཝཾ་ཆོས་སྒར་འགྱུར་མེད་གླིང་།', '贝玛艾旺却噶久美林寺', 'Pema Ewam Chögar Gyurme Ling'], null, [RW('Neten_Chokling_Rinpoche')]);
  L('orgyen_tobgyal', 'ny', 'bir', [], 1951, 1,
    ['ཨོ་རྒྱན་སྟོབས་རྒྱལ་རིན་པོ་ཆེ།', '邬金督佳仁波切', 'Orgyen Tobgyal Rinpoche'],
    ['མཆོག་གླིང་གཏེར་གསར་གྱི་བརྒྱུད་འཛིན།', '秋林新伏藏传承持有者', 'Holder of the Chokling Tersar lineage'], null, null, [RW('Orgyen_Tobgyal_Rinpoche')]);
  L('pema_wangyal', 'ny', 'dordogne', [], 1945, 0,
    ['སྤྲུལ་སྐུ་པདྨ་དབང་རྒྱལ།', '祖古贝玛旺嘉', 'Tulku Pema Wangyal'],
    ['བཀའ་འགྱུར་རིན་པོ་ཆེའི་སྲས། ལོ་གསུམ་སྒྲུབ་གྲྭའི་བླ་མ།', '甘珠尔仁波切长子；宁玛三年闭关中心主持', 'Eldest son of Kangyur Rinpoche; resident master of the Nyingma three-year retreats'], null, null, []);
  L('jigme_khyentse', 'ny', 'dordogne', [], null, 0,
    ['འཇིགས་མེད་མཁྱེན་བརྩེ་རིན་པོ་ཆེ།', '吉美钦哲仁波切', 'Jigme Khyentse Rinpoche'],
    ['བཀའ་འགྱུར་རིན་པོ་ཆེའི་སྲས།', '甘珠尔仁波切之子', 'Son of Kangyur Rinpoche'], null, null, []);
  L('dzigar_kongtrul', 'ny', 'crestone', [], 1964, 1,
    ['འཛི་སྒར་ཀོང་སྤྲུལ་རིན་པོ་ཆེ།', '吉噶康楚仁波切', 'Dzigar Kongtrul Rinpoche'],
    ['འཛི་སྒར་ཀོང་སྤྲུལ་སྐུ་ཕྲེང་གསུམ་པ།', '第三世吉噶康楚', '3rd Dzigar Kongtrul'],
    ['ཀློང་ཆེན་འཇིགས་མེད་བསམ་གཏན་གླིང་།', '龙钦吉美桑丹林', 'Longchen Jigme Samten Ling'], null, [W('Dzigar_Kongtrul_Rinpoche')]);
  L('tarthang', 'ny', 'berkeley', [], 1934, 0,
    ['དར་ཐང་སྤྲུལ་སྐུ།', '塔唐祖古', 'Tarthang Tulku'],
    ['རྙིང་མའི་བསྟི་གནས་དང་ཨོ་རྒྱན་གླིང་གི་སྲོལ་འབྱེད།', '宁玛学院与邬金林创办人', 'Founder of the Nyingma Institute and Odiyan'], null, null, [W('Tarthang_Tulku')]);
  L('tsewang_dongyal', 'ny', 'sidneycenter', [], 1950, 0,
    ['མཁན་པོ་ཚེ་དབང་དོན་རྒྱལ།', '堪布才旺东嘉', 'Khenpo Tsewang Dongyal'],
    ['པདྨ་བསམ་ཡས་གླིང་གི་མཁན་པོ།', '莲花桑耶林住持', 'Abbot of Padma Samye Ling'], null, null, []);
  L('gangteng', 'ny', 'gangtey', [], 1955, 0,
    ['སྒང་སྟེང་སྤྲུལ་སྐུ་རིན་པོ་ཆེ།', '岗顶祖古仁波切', 'Gangteng Tulku Rinpoche'],
    ['སྒང་སྟེང་སྤྲུལ་སྐུ་སྐུ་ཕྲེང་དགུ་པ། པད་གླིང་བརྒྱུད་འཛིན།', '第九世岗顶祖古；贝玛林巴传承持有者', '9th Gangteng Tulku; holder of the Pema Lingpa lineage'],
    ['སྒང་སྟེང་དགོན།', '岗提寺', 'Gangteng Monastery'], null, []);
  L('namkhai_nyingpo', 'ny', 'bumthang', [], 1966, 0,
    ['ནམ་མཁའི་སྙིང་པོ་རིན་པོ་ཆེ།', '南开宁波仁波切', 'Namkhai Nyingpo Rinpoche'],
    ['ནམ་མཁའི་སྙིང་པོ་སྐུ་ཕྲེང་བདུན་པ།', '第七世南开宁波', '7th Namkhai Nyingpo'],
    ['ལྷོ་བྲག་མཁར་ཆུ་དགོན།', '洛扎卡久寺', 'Lhodrak Kharchu Monastery'], null, []);
  L('garab', 'ny', 'rangjung', [], null, 0,
    ['གདུང་སྲས་དགའ་རབ་རིན་པོ་ཆེ།', '东瑟噶拉仁波切', 'Dungse Garab Rinpoche'],
    ['བདུད་འཇོམས་གཏེར་གསར་གྱི་བརྒྱུད་འཛིན།', '敦珠新伏藏传承持有者', 'Holder of the Dudjom Tersar lineage'],
    ['རང་འབྱུང་འོད་གསལ་ཆོས་གླིང་།', '让琼沃色却林寺', 'Rangjung Woesel Choeling'], null, []);
  L('asong', 'ny', 'yarchen', [], null, 0,
    ['ཨ་སོང་སྤྲུལ་སྐུ།', '阿松仁波切', 'Asong Tulku'],
    ['ཡ་ཆེན་སྒར་གྱི་མཁན་པོ། ཨ་ཁྱུག་རིན་པོ་ཆེའི་ཆོས་བདག', '亚青寺住持；阿秋法王法嗣', 'Abbot of Yarchen Gar; heir of Achuk Rinpoche'], null, null, []);
  L('phurba_tashi', 'ny', 'yarchen', [], 1968, 0,
    ['ཕུར་པ་བཀྲ་ཤིས་རིན་པོ་ཆེ།', '普巴扎西仁波切', 'Phurba Tashi Rinpoche'],
    ['ཨ་ཁྱུག་རིན་པོ་ཆེའི་སློབ་མ་གཙོ་བོ།', '阿秋法王主要弟子之一', 'A main disciple of Achuk Rinpoche'], null, null, [RW('Phurba_Tashi_Rinpoche')]);
  L('tenzin_lungtok', 'ny', 'dzogchen', [], 1974, 0,
    ['རྫོགས་ཆེན་བསྟན་འཛིན་ལུང་རྟོགས་ཉི་མ།', '佐钦·丹增龙多尼玛', 'Dzogchen Tenzin Lungtok Nyima'],
    ['རྫོགས་ཆེན་དགོན་གྱི་དགོན་བདག', '佐钦寺寺主；境内尊为第七世佐钦法王', 'Head of Dzogchen Monastery; held in Tibet to be the 7th Dzogchen Rinpoche'],
    ['རྫོགས་ཆེན་དགོན།', '佐钦寺', 'Dzogchen Monastery'], null, []);
  L('sherab_zangpo', 'ny', 'yilhung', [], 1963, 0,
    ['མཁན་པོ་ཤེས་རབ་བཟང་པོ།', '希阿荣博堪布', 'Khenpo Sherab Zangpo'],
    ['བཀྲ་ཤིས་ཁྲི་གླིང་གི་སྲོལ་འབྱེད།', '扎西持林闭关中心创办人；晋美彭措法王弟子', 'Founder of Tashi Triling retreat centre; student of Khenpo Jigme Phuntsok'],
    ['བཀྲ་ཤིས་ཁྲི་གླིང་།', '扎西持林', 'Tashi Triling'], null, [RW('Khenpo_Sherab_Zangpo'), W('Sherab_Zangpo')]);
  L('tenzin_gyatso_l', 'ny', 'larung', [], null, 0,
    ['སྤྲུལ་སྐུ་བསྟན་འཛིན་རྒྱ་མཚོ།', '丹增嘉措活佛', 'Tulku Tenzin Gyatso'],
    ['བླ་རུང་སྒར་གྱི་དགེ་རྒན་ཆེན་མོ།', '喇荣五明佛学院主要传法上师之一', 'A senior teacher at Larung Gar'], LARUNG, null, []);

  L('yeshe_phuntsok', 'ny', 'larung', [], 1971, 0,
    ['མཁན་པོ་ཡེ་ཤེས་ཕུན་ཚོགས།', '益西彭措堪布', 'Khenpo Yeshe Phuntsok'],
    ['བླ་རུང་སྒར་གྱི་མཁན་པོ།', '喇荣五明佛学院堪布；1996年起负责汉僧教学', 'Khenpo of Larung Gar; has taught its Chinese-speaking monastics since 1996'], LARUNG, null, [W('Khenpo_Yeshe_Phuntsok')]);

  /* ---------- Sakya ---------- */
  L('dzongsar_khyentse', 'sa', 'bir', ['dzongsar'], 1961, 1,
    ['རྫོང་གསར་འཇམ་དབྱངས་མཁྱེན་བརྩེ་རིན་པོ་ཆེ།', '宗萨蒋扬钦哲仁波切', 'Dzongsar Jamyang Khyentse Rinpoche'],
    ['རྫོང་གསར་དགོན་གྱི་དགོན་བདག མཁྱེན་བརྩེའི་བརྒྱུད་འཛིན།', '宗萨寺寺主；钦哲传承持有者（利美）', 'Head of Dzongsar Monastery; holder of the Khyentse lineage (Rimé)'],
    ['རྫོང་གསར་མཁྱེན་བརྩེ་ཆོས་ཀྱི་བློ་གྲོས་བཤད་གྲྭ།', '宗萨钦哲确吉罗卓佛学院（炯达拉）', 'Dzongsar Khyentse Chökyi Lodrö Institute, Chauntra'],
    ['འབྲུག་ཡུལ་དུ་འཁྲུངས། གནས་སྣ་ཚོགས་སུ་ཆོས་འབྲེལ་གནང་བས་བཞུགས་གནས་གཏན་འཇགས་མེད།', '生于不丹；常年各地弘法，并无固定驻地，此处按其在印度的佛学院标注。', 'Born in Bhutan; teaches widely and has no fixed residence. Placed here at his institute in India.'],
    [W('Dzongsar_Jamyang_Khyentse_Rinpoche')]);
  L('jetsun_kushok', 'sa', 'vancouver', ['sakya'], 1938, 0,
    ['རྗེ་བཙུན་སྐུ་ཞབས་འཆི་མེད་ཀླུ་སྡིངས།', '杰尊姑秀·企美鲁顶', 'Jetsun Kushok Chimey Luding'],
    ['ས་སྐྱ་གོང་མ་ཁྲི་ཆེན་གྱི་གཅེན་མོ།', '萨迦赤钦法王之姊；萨迦派资深女性上师', 'Elder sister of Sakya Trichen; senior Sakya teacher'],
    ['ས་སྐྱ་ཚེ་ཆེན་ཐུབ་བསྟན་གླིང་།', '萨迦泽千图登林', 'Sakya Tsechen Thubten Ling'], null, []);

  /* ---------- Kagyu ---------- */
  L('jamgon_kongtrul', 'ka', null, [], 1995, 1,
    ['འཇམ་མགོན་ཀོང་སྤྲུལ་མི་འགྱུར་གྲགས་པ་སེང་གེ', '蒋贡康楚·明就札巴僧格', 'Jamgön Kongtrul Mingyur Drakpa Senge'],
    ['འཇམ་མགོན་ཀོང་སྤྲུལ་སྐུ་ཕྲེང་བཞི་པ།' + TWO, '第四世蒋贡康楚（两位受认定者之一）', '4th Jamgön Kongtrul (one of two recognised holders)'], null,
    ['མཐའ་ཡས་རྡོ་རྗེས་ངོས་འཛིན་གནང་། ཨོ་རྒྱན་འཕྲིན་ལས་རྡོ་རྗེ་དང་ཏཱ་ལའི་བླ་མས་ངོས་འཛིན་གནང་བའི་བློ་གྲོས་ཆོས་ཀྱི་ཉི་མས་ ༢༠༡༦ ལོར་སྡོམ་པ་ཕུལ།',
     '由泰耶多杰认定。另一位由邬金钦列多杰与达赖喇嘛认定的洛卓却吉尼玛（1995年生）已于2016年舍戒。',
     'Recognised by Thaye Dorje. The other holder, Lodrö Chökyi Nyima (b. 1995), recognised by Ogyen Trinley Dorje and the Dalai Lama, gave up his monastic vows in 2016.'],
    [W('Jamgon_Kongtrul')],
    { cn: false, loc: { bo: 'བལ་ཡུལ་དུ་འཁྲུངས། སྒྲུབ་པ་དང་ཆོས་འཆད་སྤེལ་མར་གནང་། བཞུགས་གནས་མི་གསལ།', zh: '生于尼泊尔；闭关与传法相间，驻地未详', en: 'Born in Nepal; alternates retreat and teaching; base not stated' } });
  L('sangye_nyenpa', 'ka', 'kathmandu', [], 1964, 0,
    ['སངས་རྒྱས་མཉན་པ་རིན་པོ་ཆེ།', '桑杰年巴仁波切', 'Sangye Nyenpa Rinpoche'],
    ['སངས་རྒྱས་མཉན་པ་སྐུ་ཕྲེང་བཅུ་པ།', '第十世桑杰年巴', '10th Sangye Nyenpa'],
    ['བན་ཆེན་ཕུན་ཚོགས་དར་རྒྱས་གླིང་།', '班千寺（斯瓦扬布）', 'Benchen Monastery, Swayambhu'], null, []);
  L('mingyur', 'ka', 'kathmandu', [], 1975, 1,
    ['ཡོངས་དགེ་མི་འགྱུར་རིན་པོ་ཆེ།', '詠给明就仁波切', 'Yongey Mingyur Rinpoche'],
    ['ཡོངས་དགེ་མི་འགྱུར་སྐུ་ཕྲེང་བདུན་པ།', '第七世詠给明就；德噶禅修社群导师', '7th Yongey Mingyur; head of the Tergar community'],
    ['གཏེར་སྒར་འོད་གསལ་གླིང་།', '德噶光明寺', 'Tergar Osel Ling'], null, [W('Yongey_Mingyur_Rinpoche')]);
  L('tsoknyi', 'ka', 'kathmandu', [], 1966, 1,
    ['ཚོགས་གཉིས་རིན་པོ་ཆེ།', '措尼仁波切', 'Tsoknyi Rinpoche'],
    ['ཚོགས་གཉིས་སྐུ་ཕྲེང་གསུམ་པ།', '第三世措尼；竹巴噶举与宁玛传承', '3rd Tsoknyi; Drukpa Kagyu and Nyingma lineages'], null, null, [W('Tsoknyi_Rinpoche')]);
  L('phakchok', 'ka', 'kathmandu', ['riwoche'], 1981, 1,
    ['འཕགས་མཆོག་རིན་པོ་ཆེ།', '帕秋仁波切', 'Phakchok Rinpoche'],
    ['སྟག་ལུང་བཀའ་བརྒྱུད་ཀྱི་བརྒྱུད་འཛིན། བཀའ་རྙིང་བཤད་སྒྲུབ་གླིང་གི་རྡོ་རྗེ་སློབ་དཔོན།', '达隆噶举主要传承持有者；噶宁谢珠林金刚上师', 'Chief lineage holder of the Taklung Kagyu; vajra master of Ka-Nying Shedrub Ling'],
    ['བཀའ་རྙིང་བཤད་སྒྲུབ་གླིང་།', '噶宁谢珠林寺（博达）', 'Ka-Nying Shedrub Ling, Boudha'], null, [W('Phakchok_Rinpoche')]);
  L('dokhampa', 'ka', 'kathmandu', [], 1981, 1,
    ['རྒྱལ་བ་མདོ་ཁམས་པ་འཇིགས་མེད་པདྨ་ཉིན་བྱེད།', '嘉瓦多康巴·吉美贝玛宁杰', 'Gyalwa Dokhampa Jigme Pema Nyinjadh'],
    ['ཁམས་སྤྲུལ་སྐུ་ཕྲེང་དགུ་པ།' + TWO, '第九世康祖仁波切（两位受认定者之一）', '9th Khamtrul Rinpoche (one of two recognised holders)'],
    ['འབྲུག་ཨ་མི་དེ་ཝའི་རི་བོ།', '竹·阿弥陀佛山', 'Druk Amitabha Mountain'], null, [W('Khamtrul_Rinpoche')]);
  L('khamtrul', 'ka', 'tashijong', [], 1980, 1,
    ['ཁམས་སྤྲུལ་བཤད་སྒྲུབ་ཉི་མ།', '康祖·谢竹尼玛', 'Khamtrul Shedrub Nyima'],
    ['ཁམས་སྤྲུལ་སྐུ་ཕྲེང་དགུ་པ།' + TWO, '第九世康祖仁波切（两位受认定者之一）', '9th Khamtrul Rinpoche (one of two recognised holders)'],
    ['ཁམས་པ་སྒར།', '康巴噶寺', 'Khampagar Monastery'], null, [W('Khamtrul_Rinpoche')]);
  L('thuksey', 'ka', 'darjeeling', [], 1986, 0,
    ['ཐུགས་སྲས་རིན་པོ་ཆེ།', '突谢仁波切', 'Thuksey Rinpoche'],
    ['ཐུགས་སྲས་སྐུ་ཕྲེང་གཉིས་པ། འབྲུག་པའི་བརྒྱུད་འཛིན།', '第二世突谢；竹巴传承持有者', '2nd Thuksey; a regent of the Drukpa lineage'],
    ['འབྲུག་ཐུབ་བསྟན་གསང་སྔགས་ཆོས་གླིང་།', '竹·图登桑阿却林寺', 'Druk Thupten Sangag Choeling'], null, []);
  L('lodro_donyo', 'ka', 'mirik', [], 1943, 0,
    ['མཁན་པོ་བློ་གྲོས་དོན་ཡོད།', '堪布洛卓东由', 'Khenpo Lodrö Dönyö'],
    ['འབོ་དཀར་དགོན་གྱི་མཁན་པོ།', '波卡寺住持', 'Abbot of Bokar Monastery'],
    ['འབོ་དཀར་ངེས་དོན་ཆོས་འཁོར་གླིང་།', '波卡寺', 'Bokar Ngedon Chokhor Ling'], null, []);
  L('zurmang_gharwang', 'ka', 'gangtok', ['zurmang'], 1965, 1,
    ['ཟུར་མང་གར་དབང་རིན་པོ་ཆེ།', '苏莽嘎旺仁波切', 'Zurmang Gharwang Rinpoche'],
    ['ཟུར་མང་གར་དབང་སྐུ་ཕྲེང་བཅུ་གཉིས་པ། ཟུར་མང་བཀའ་བརྒྱུད་ཀྱི་དབུ་འཛིན།', '第十二世苏莽嘎旺；苏莽噶举法主', '12th Zurmang Gharwang; head of the Zurmang Kagyu'],
    ['གླིང་བསྡུམས་ཟུར་མང་དགོན།', '林敦苏莽寺', 'Zurmang Monastery, Lingdum'], null, [W('Zurmang_Gharwang_Rinpoche')]);
  L('ponlop', 'ka', 'seattle', [], 1965, 1,
    ['རྫོགས་ཆེན་དཔོན་སློབ་རིན་པོ་ཆེ།', '竹庆本乐仁波切', 'Dzogchen Ponlop Rinpoche'],
    ['རྫོགས་ཆེན་དཔོན་སློབ་སྐུ་ཕྲེང་བདུན་པ།', '第七世竹庆本乐；那烂陀菩提创办人', '7th Dzogchen Ponlop; founder of Nalandabodhi'], null, null, [W('Dzogchen_Ponlop_Rinpoche')]);
  L('yeshe_losal', 'ka', 'samyeling', [], 1943, 1,
    ['བླ་མ་ཡེ་ཤེས་བློ་གསལ་རིན་པོ་ཆེ།', '喇嘛耶喜洛萨仁波切', 'Lama Yeshe Losal Rinpoche'],
    ['བཀའ་བརྒྱུད་བསམ་ཡས་གླིང་གི་མཁན་པོ།', '噶举桑耶林住持', 'Abbot of Kagyu Samye Ling'], null, null, [W('Lama_Yeshe_Losal_Rinpoche')]);
  L('garchen', 'ka', 'chinovalley', [], 1936, 1,
    ['མགར་ཆེན་རིན་པོ་ཆེ།', '噶千仁波切', 'Garchen Rinpoche'],
    ['མགར་ཆེན་སྐུ་ཕྲེང་བརྒྱད་པ། འབྲི་གུང་བཀའ་བརྒྱུད།', '第八世噶千；直贡噶举', '8th Garchen; Drikung Kagyu'],
    ['མགར་ཆེན་ནང་བསྟན་བསྟི་གནས།', '噶千佛学院', 'Garchen Buddhist Institute'], null, [W('Garchen_Rinpoche')]);
  L('dongbao', 'ka', 'lijiang', [], 1967, 1,
    ['འཇང་ས་ཐམ་གྱི་དྲུང་པ་ཧོ་ཐོག་ཐུ།', '东宝·仲巴呼图克图', 'Dongbao Zhongba Hutuktu'],
    ['ཀྲུང་གོ་ནང་བསྟན་མཐུན་ཚོགས་ཀྱི་ཚོགས་གཙོ་གཞོན་པ། ཀརྨ་བཀའ་བརྒྱུད།', '中国佛教协会副会长；云南省佛教协会会长；噶玛噶举', 'Vice-president of the Buddhist Association of China; president of its Yunnan branch; Karma Kagyu'], null, null, [BAC]);

  /* ---------- Gelug ---------- */
  L('jangtse_choje', 'ge', 'bylakuppe', [], null, 1,
    ['བྱང་རྩེ་ཆོས་རྗེ་སྒོ་སོག་རིན་པོ་ཆེ།', '绛孜法主·果硕仁波切', 'Jangtse Chöje Gosok Rinpoche'],
    ['བྱང་རྩེ་ཆོས་རྗེ། དགའ་ལྡན་ཁྲི་པའི་ཁྲི་རིམ་གྱི་གོ་གནས།', '绛孜法主（甘丹赤巴两个候任法位之一）', 'Jangtse Chöje, one of the two seats next in line for Ganden Tripa'], SERAMEY, null,
    [{ t: 'tibetoffice.org (2025)', u: 'https://tibetoffice.org/?p=9380' }]);
  L('sharpa_choje', 'ge', 'bylakuppe', [], 1956, 1,
    ['ཤར་པ་ཆོས་རྗེ་ངག་དབང་འབྱོར་ལྡན།', '夏巴法主·阿旺觉丹', 'Sharpa Chöje Ngawang Jorden'],
    ['ཤར་པ་ཆོས་རྗེ། (༢༠༢༥ ལོར་བསྐོ་བཞག)', '夏巴法主（2025年任命）；曾任上密院、色拉麦扎仓住持', 'Sharpa Chöje (appointed 2025); former abbot of Gyutö and Sera Mey'], SERAMEY, null,
    [{ t: 'Nalanda Monastery (Jan 2026)', u: 'https://nalanda-monastery.eu/wp-content/uploads/2026/01/Sharpa-Choeje-eng.pdf' }]);
  L('drepung_tripa', 'ge', 'mundgod', [], null, 1,
    ['འབྲས་སྤུངས་ཁྲི་པ་རྟོགས་ལྡན་རིན་པོ་ཆེ།', '哲蚌赤巴·多丹仁波切', 'Drepung Tripa Togden Rinpoche'],
    ['འབྲས་སྤུངས་དགོན་གྱི་ཁྲི་པ།', '哲蚌寺法台', 'Throne-holder of Drepung Monastery'],
    ['འབྲས་སྤུངས་བླ་སྤྱི།', '哲蚌寺（蒙果德）', 'Drepung Monastery, Mundgod'], null,
    [{ t: 'dalailama.com (Dec 2025)', u: 'https://www.dalailama.com/news/prayers-for-his-holiness-the-dalai-lamas-long-life-at-drepung-monastery' }]);
  L('changkya', 'ge', 'mundgod', [], null, 1,
    ['ལྕང་སྐྱ་རིན་པོ་ཆེ།', '章嘉仁波切', 'Changkya Rinpoche'],
    ['ལྕང་སྐྱ་ཧོ་ཐོག་ཐུའི་ཡང་སྲིད། (ཏཱ་ལའི་བླ་མས་ངོས་འཛིན་གནང་བ།)', '章嘉呼图克图转世（达赖喇嘛认定）', 'Reincarnation of the Changkya Hutuktu (recognised by the Dalai Lama)'],
    ['འབྲས་སྤུངས་སྒོ་མང་གྲྭ་ཚང་།', '哲蚌寺果芒扎仓', 'Drepung Gomang'], null,
    [NGAMCHO]);
  L('kundeling', 'ge', null, [], null, 1,
    ['ཀུན་བདེ་གླིང་རྟ་ཚག་རྗེ་དྲུང་རིན་པོ་ཆེ།', '功德林·达察杰仲仁波切', 'Kundeling Tatsak Jedrung Rinpoche'],
    ['ཀུན་བདེ་གླིང་རྟ་ཚག་སྐུ་ཕྲེང་བཅུ་གསུམ་པ།', '第十三世功德林达察活佛', '13th Kundeling Tatsak Rinpoche'], null, null,
    [NGAMCHO, { t: 'tibet.net (2026)', u: 'https://tibet.net/?p=269269' }],
    { cn: false, loc: { bo: 'རྒྱ་གར་དུ་བཞུགས། ༢༠༢༦ ལོར་དྷ་རམ་ས་ལ་དང་མ་ན་ལིར་མཛད་འཕྲིན་བསྐྱངས།', zh: '居印度；2026年曾在达兰萨拉、马纳利活动', en: 'Lives in India; active in Dharamsala and Manali in 2026' } });
  L('samdhong', 'ge', 'dharamsala', [], 1939, 1,
    ['ཟམ་གདོང་རིན་པོ་ཆེ་བློ་བཟང་བསྟན་འཛིན།', '桑东仁波切·洛桑丹增', 'Samdhong Rinpoche Lobsang Tenzin'],
    ['ཟམ་གདོང་སྐུ་ཕྲེང་ལྔ་པ། བཀའ་ཁྲི་ཟུར་པ།', '第五世桑东仁波切；前噶伦赤巴', '5th Samdhong Rinpoche; former Kalon Tripa'], null, null, [W('Samdhong_Rinpoche')]);
  L('kirti', 'ge', 'dharamsala', ['kirti'], 1942, 0,
    ['ཀིརྟི་རིན་པོ་ཆེ།', '格尔登仁波切', 'Kirti Rinpoche'],
    ['ཀིརྟི་སྐུ་ཕྲེང་བཅུ་གཅིག་པ།', '第十一世格尔登仁波切', '11th Kirti Rinpoche'],
    ['ཀིརྟི་བྱེས་པ་གྲྭ་ཚང་།', '格尔登寺（达兰萨拉）', 'Kirti Jepa Dratsang'], null,
    [{ t: 'tibet.net (2026)', u: 'https://tibet.net/?p=266502' }]);
  L('namgyal_abbot', 'ge', 'dharamsala', [], null, 1,
    ['རྣམ་རྒྱལ་མཁན་པོ་བློ་བཟང་བསམ་གཏན།', '尊胜寺住持·洛桑桑丹', 'Namgyal Abbot Lobsang Samten'],
    ['རྣམ་རྒྱལ་གྲྭ་ཚང་གི་མཁན་པོ།', '尊胜寺（南嘉寺）住持', 'Abbot of Namgyal Monastery'],
    ['རྣམ་རྒྱལ་གྲྭ་ཚང་།', '尊胜寺', 'Namgyal Monastery'], null,
    [{ t: 'dalailama.com (Apr 2026)', u: 'https://www.dalailama.com/news/offering-of-prayers-that-his-holiness-the-dalai-lama-may-live-long' }]);
  L('yangten', 'ge', 'dharamsala', [], 1978, 1,
    ['ཡང་སྟེང་རིན་པོ་ཆེ།', '扬丁仁波切', 'Yangten Rinpoche'],
    ['དཀར་མཛེས་དགོན་གྱི་སྤྲུལ་སྐུ།', '甘孜寺活佛；格西', 'Tulku of Kandze Monastery; geshe'], null, null,
    [{ t: 'Tushita (May 2026)', u: 'https://tushita.info/events/yangten-rinpoche-opening-the-heart-through-compassion/' }]);
  L('serkong', 'ge', 'dharamsala', [], 1984, 1,
    ['གསེར་ཀོང་མཚན་ཞབས་རིན་པོ་ཆེ།', '色贡参夏仁波切', 'Serkong Tsenshab Rinpoche'],
    ['གསེར་ཀོང་མཚན་ཞབས་སྐུ་ཕྲེང་གཉིས་པ།', '第二世色贡参夏', '2nd Serkong Tsenshab'], null, null,
    [{ t: 'Tushita (2026)', u: 'https://tushita.info/?p=89348' }]);
  L('bakula', 'ge', 'leh', [], 2005, 1,
    ['བ་ཀུ་ལ་རིན་པོ་ཆེ།', '巴库拉仁波切', 'Bakula Rinpoche'],
    ['བ་ཀུ་ལ་སྐུ་ཕྲེང་ཉི་ཤུ་པ།', '第二十世巴库拉', '20th Bakula Rinpoche'],
    ['དཔེ་ཐུབ་དགོན།', '白脱寺（斯比图克）', 'Pethup (Spituk) Gompa'], null, [W('Bakula_Rinpoche')]);
  L('thiksey', 'ge', 'leh', [], null, 0,
    ['ཁྲིག་རྩེ་རིན་པོ་ཆེ།', '提克西仁波切', 'Thiksey Rinpoche'],
    ['ཁྲིག་རྩེ་དགོན་གྱི་དགོན་བདག', '提克西寺寺主', 'Head lama of Thiksey Monastery'],
    ['ཁྲིག་རྩེ་དགོན།', '提克西寺', 'Thiksey Monastery'], null, []);
  L('zeekgyab', 'ge', 'bylakuppe', ['tashilhunpo'], null, 0,
    ['གཟིགས་རྒྱབ་རིན་པོ་ཆེ།', '司嘉仁波切', 'Zeekgyab Rinpoche'],
    ['བཀྲ་ཤིས་ལྷུན་པོའི་མཁན་པོ།', '扎什伦布寺（拜拉库比）住持', 'Abbot of Tashi Lhunpo Monastery, Bylakuppe'],
    ['བཀྲ་ཤིས་ལྷུན་པོ།', '扎什伦布寺（拜拉库比）', 'Tashi Lhunpo Monastery, Bylakuppe'], null, []);
  L('lochen', 'ge', 'kaza', [], 1962, 0,
    ['ལོ་ཆེན་སྤྲུལ་སྐུ།', '洛钦祖古', 'Lochen Tulku'],
    ['ལོ་ཆེན་རིན་ཆེན་བཟང་པོའི་སྐུ་ཕྲེང་བཅུ་དགུ་པ། དཀྱིལ་དགོན་གྱི་དགོན་བདག', '大译师仁钦桑波第十九世转世；基寺寺主', '19th incarnation of Lochen Rinchen Zangpo; head of Key Monastery'],
    ['དཀྱིལ་དགོན།', '基寺（斯比提）', 'Key Monastery, Spiti'], null, []);
  L('hu_xuefeng', 'ge', 'beijing', [], null, 1,
    ['ཧུའུ་ཞུའེ་ཧྥུང་།', '胡雪峰', 'Hu Xuefeng'],
    ['དགའ་ལྡན་བྱིན་ཆགས་གླིང་གི་མཁན་པོ། ཀྲུང་གོ་ནང་བསྟན་མཐུན་ཚོགས་ཀྱི་ཚོགས་གཙོ་གཞོན་པ།', '雍和宫住持；中国佛教协会副会长（蒙古族）', 'Abbot of Yonghe Temple; vice-president of the Buddhist Association of China (Mongol)'],
    ['དགའ་ལྡན་བྱིན་ཆགས་གླིང་།', '雍和宫', 'Yonghe Temple'], null, [BAC]);
  L('reting', 'ge', 'reting', [], null, 1,
    ['རྭ་སྒྲེང་བློ་གྲོས་རྒྱ་མཚོ་འཕྲིན་ལས་ལྷུན་གྲུབ།', '热振·洛追嘉措赤列伦珠', 'Reting Lodrö Gyatso Trinley Lhündrup'],
    ['རྭ་སྒྲེང་སྐུ་ཕྲེང་བདུན་པ། (ཀྲུང་གོ་སྲིད་གཞུང་གིས་ངོས་འཛིན་བྱས་པ།)', '第七世热振活佛（中国政府认定）', '7th Reting Rinpoche (recognised by the Chinese government)'],
    ['རྭ་སྒྲེང་དགོན།', '热振寺', 'Reting Monastery'],
    ['༢༠༠༠ ལོར་ཀྲུང་གོ་སྲིད་གཞུང་གིས་ངོས་འཛིན་བྱས། བཙན་བྱོལ་བོད་མིའི་སྒྲིག་འཛུགས་ཀྱིས་ངོས་ལེན་མི་བྱེད།', '2000年由中国政府认定坐床；流亡藏人行政机构不予承认。', 'Installed by the Chinese government in 2000; not accepted by the exile administration.'],
    [W('Reting_Rinpoche')]);
  L('drukhang', 'ge', 'nagqu', [], 1955, 0,
    ['གྲུབ་ཁང་ཐུབ་བསྟན་མཁས་གྲུབ།', '珠康·土登克珠', 'Drukhang Thubten Khedrup'],
    ['གྲུབ་ཁང་སྐུ་ཕྲེང་བདུན་པ།', '第七世珠康活佛；曾任中国佛协副会长（2020–2025）及佛协西藏分会会长', '7th Drukhang Rinpoche; vice-president of the Buddhist Association of China 2020–25 and former president of its Tibet branch'],
    ['ཞབས་བརྟན་དགོན།', '孝登寺', 'Shabten Monastery'], null, [BAC10]);
  L('tsemonling', 'ge', 'lhasa', [], 1950, 0,
    ['ཚེ་སྨོན་གླིང་བསྟན་འཛིན་འཕྲིན་ལས།', '策墨林·单增赤列', 'Tsemonling Tenzin Trinley'],
    ['ཚེ་སྨོན་གླིང་རིན་པོ་ཆེ།', '策墨林活佛；曾任中国佛协副会长（2020–2025）', 'Tsemonling Rinpoche; vice-president of the Buddhist Association of China 2020–25'],
    ['ཚེ་སྨོན་གླིང་།', '策墨林寺', 'Tsemonling'], null, [BAC10]);
  L('shogdrung', 'ge', 'litang', [], 1949, 0,
    ['ལི་ཐང་ཞབས་དྲུང་དཔལ་ལྡན་རྡོ་རྗེ།', '香根·巴登多吉', 'Xianggen Palden Dorje'],
    ['ལི་ཐང་དགོན་གྱི་སྤྲུལ་སྐུ།', '理塘寺香根活佛；曾任中国佛协副会长（2020–2025）', 'Tulku of Litang Monastery; vice-president of the Buddhist Association of China 2020–25'],
    ['ལི་ཐང་དགོན་ཐུབ་ཆེན་བྱམས་པ་གླིང་།', '理塘长青春科尔寺', 'Litang Monastery'], null, [BAC10]);
  L('gungthang', 'ge', 'labrang', [], null, 0,
    ['གུང་ཐང་ཚང་སྐུ་ཕྲེང་བདུན་པ།', '第七世贡唐仓活佛', '7th Gungthang Rinpoche'],
    ['བླ་བྲང་དགོན་གྱི་གསེར་ཁྲི་བཞིའི་ཡ་གྱལ།', '拉卜楞寺四大赛赤之一', 'One of the four “golden throne” tulkus of Labrang'],
    ['བླ་བྲང་བཀྲ་ཤིས་འཁྱིལ།', '拉卜楞寺', 'Labrang Tashikhyil'], null, []);
  L('serkhri', 'ge', 'kumbum', [], null, 0,
    ['གསེར་ཁྲི་ཆོས་ཀྱི་བློ་གྲོས་རྒྱ་མཚོ།', '赛赤·确吉洛智嘉措', 'Serkhri Chökyi Lodrö Gyatso'],
    ['སྐུ་འབུམ་གྱི་གསེར་ཁྲི་རིན་པོ་ཆེ།', '塔尔寺赛赤活佛；曾任中国佛协副会长（2020–2025）', 'Serkhri Rinpoche of Kumbum; vice-president of the Buddhist Association of China 2020–25'],
    ['སྐུ་འབུམ་བྱམས་པ་གླིང་།', '塔尔寺', 'Kumbum Monastery'], null, [BAC10]);

  /* ---------- Yungdrung Bon (appendix) ---------- */
  L('menri_ponlop', 'bon', 'dolanji', [], 1962, 0,
    ['སྨན་རིའི་དཔོན་སློབ་འཕྲིན་ལས་ཉི་མ།', '曼日本洛·成列尼玛', 'Menri Ponlop Trinley Nyima'],
    ['སྨན་རི་གླིང་གི་དཔོན་སློབ།', '曼日寺首席教授师（本洛）', 'Head teacher (Ponlop) of Menri Monastery'],
    ['དཔལ་གཤེན་བསྟན་སྨན་རི་གླིང་།', '曼日寺（多兰吉）', 'Pal Shenten Menri Ling'], null, []);
  L('tenpa_yungdrung', 'bon', 'kathmandu', [], 1969, 1,
    ['མཁན་ཆེན་བསྟན་པ་གཡུང་དྲུང་།', '堪钦丹巴雍仲', 'Khenchen Tenpa Yungdrung'],
    ['ཁྲི་བརྟན་ནོར་བུ་རྩེའི་མཁན་པོ།', '赤丹诺布泽寺住持', 'Abbot of Triten Norbutse'],
    ['ཁྲི་བརྟན་ནོར་བུ་རྩེ།', '赤丹诺布泽寺', 'Triten Norbutse'], null,
    [{ t: 'Buddhistdoor (2025)', u: 'https://www.buddhistdoor.net/?p=45120' }]);
  L('tenzin_wangyal', 'bon', 'shipman', [], 1961, 1,
    ['བསྟན་འཛིན་དབང་རྒྱལ་རིན་པོ་ཆེ།', '丹增旺杰仁波切', 'Tenzin Wangyal Rinpoche'],
    ['ལིག་མིན་ཆ་བསྟི་གནས་ཀྱི་སྲོལ་འབྱེད།', '利米恰国际创办人', 'Founder of Ligmincha International'],
    ['ལིག་མིན་ཆ།', '利米恰（宁静岭闭关中心）', 'Ligmincha, Serenity Ridge'],
    ['འདིར་ལིག་མིན་ཆའི་ལྟེ་གནས་ལྟར་བཀོད།', '此处按利米恰总部所在地标注。', 'Placed at the headquarters of Ligmincha.'], [W('Tenzin_Wangyal_Rinpoche')]);

  /* ---------- Inside China: further khenpos and abbots ---------- */
  P('jigdril', 33.35, 101.0, true, 'res', ['གཅིག་སྒྲིལ།', '久治（果洛）', 'Jigdril, Golog'], R.qh);
  P('barkam', 31.9, 102.22, true, 'res', ['འབར་ཁམས།', '马尔康', 'Barkam'], R.sc);
  P('sershul', 33.05, 98.4, true, 'res', ['སེར་ཤུལ།', '石渠', 'Sershul'], R.sc);

  L('chime_rigdzin', 'ny', 'larung', [], null, 0,
    ['མཁན་པོ་འཆི་མེད་རིག་འཛིན།', '齐美仁真堪布', 'Khenpo Chimé Rigdzin'],
    ['བླ་རུང་སྒར་གྱི་མཁན་པོ།', '喇荣五明佛学院堪布', 'Khenpo of Larung Gar'], LARUNG, null, []);
  L('dasen', 'ny', 'larung', [], null, 0,
    ['མཁན་པོ་ཟླ་སེང་།', '达森堪布', 'Khenpo Dasen'],
    ['བླ་རུང་སྒར་གྱི་མཁན་པོ།', '喇荣五明佛学院堪布', 'Khenpo of Larung Gar'], LARUNG, null, []);
  L('longchen_arik', 'ny', 'sershul', [], null, 0,
    ['རྫ་ཨ་རིག་ཀློང་ཆེན་རིན་པོ་ཆེ།', '扎·阿日龙称法王', 'Dza Arik Longchen Rinpoche'],
    ['ཨ་རིག་རྫ་བཤད་གྲྭའི་འགོ་འཛིན། མཁན་ཆེན་པདྨ་ཚེ་དབང་གི་ཆོས་བདག', '阿日扎五明佛学院主持；堪钦白玛才旺法嗣', 'Head of the Arik Dza shedra; heir of Khenchen Pema Tsewang'],
    ['ཨ་རིག་རྫ་དགོན།', '阿日扎寺', 'Arik Dza Monastery'], null,
    [{ t: '豆瓣笔记：扎·阿日龙称法王简介', u: 'https://douban.com/note/607746923/?type=rec' }]);
  L('karma_rinpoche', 'ny', 'barkam', [], 1968, 1,
    ['ཀརྨ་རིན་པོ་ཆེ།', '嘎玛仁波切', 'Karma Rinpoche'],
    ['ཆང་ལེ་དགོན་གྱི་དགོན་བདག མཁན་པོའི་མཚན་གནས་ཅན།', '昌列寺住持；具堪布学位', 'Head of Changlei Monastery; holds the khenpo degree'],
    ['ཆང་ལེ་དགོན།', '昌列寺', 'Changlei Monastery'], null, [W('Karma_Rinpoche')]);
  L('tashi_sangpo', 'ny', 'jigdril', [], null, 0,
    ['མཁན་པོ་བཀྲ་ཤིས་བཟང་པོ།', '堪布扎西桑俄', 'Khenpo Tashi Sangpo'],
    ['དཔལ་ཡུལ་དར་ཐང་དགོན་གྱི་མཁན་པོ། གཉན་པོ་གཡུ་རྩེའི་ཁོར་ཡུག་སྲུང་སྐྱོབ་ཚོགས་པའི་གསར་འཛུགས་པ།', '白玉寺堪布；年保玉则生态环境保护协会创始人', 'Khenpo of Baiyu (Tarthang) Monastery; founder of the Nyanpo Yutse environmental protection association'],
    ['དཔལ་ཡུལ་དར་ཐང་དགོན།', '白玉寺（白玉达唐寺）', 'Palyul Tarthang Monastery'], null,
    [{ t: 'Dialogue Earth 作者页', u: 'https://dialogue.earth/zh/author/tashisange' }]);
  L('dorje_ten', 'ny', 'jigdril', [], 1967, 1,
    ['མཆོག་སྤྲུལ་རྡོ་རྗེ་བསྟན། (ཐུབ་བསྟན་ཡེ་ཤེས་ཉི་མ།)', '秋智多杰丹（图登益西尼玛）', 'Choktrul Dorje Ten (Thubten Yeshe Nyima)'],
    ['འོད་གསལ་ཐེག་མཆོག་ཆོས་འཁོར་གླིང་གི་མཁན་པོ། བླ་རུང་ནས་མཁན་པོའི་མཚན་གནས་ཐོབ།', '门堂·沃色特却却科林寺住持；于喇荣五明佛学院获堪布学位', 'Abbot of Osel Thegchok Chokhorling (Minthang) Monastery; holds the khenpo title from Larung Gar'],
    ['སྨིན་ཐང་འོད་གསལ་ཐེག་མཆོག་ཆོས་འཁོར་གླིང་།', '门堂·沃色特却却科林寺', 'Osel Thegchok Chokhorling, Minthang'],
    ['རྒྱལ་སྤྱིའི་བོད་དོན་ལས་འགུལ་ཁང་གི་ ༢༠༢༥ ལོའི་ཟླ་ ༡༢ པའི་གནས་ཚུལ་ལྟར་ན། ཟླ་ ༡༢ ཚེས་ ༤ ཙམ་ལ་འཛིན་བཟུང་བྱས།',
     '据国际声援西藏运动（ICT）2025年12月报道，约12月4日被当局拘押，情况不明。',
     'The International Campaign for Tibet reported in December 2025 that he was detained around 4 December; circumstances unknown.'],
    [{ t: 'ICT via tibet.net (Dec 2025)', u: 'https://tibet.net/?p=259407' }]);
  L('phuntsok_namgyal', 'sa', 'dzongsar', [], 1965, 0,
    ['མཁན་པོ་ཕུན་ཚོགས་རྣམ་རྒྱལ།', '宗萨堪布彭措朗加', 'Khenpo Phuntsok Namgyal'],
    ['རྫོང་གསར་ཁམས་བྱེ་བཤད་གྲྭའི་མཁན་པོ།', '宗萨康谢五明佛学院堪布（曾任院长）；著有《中观的秘密》《菩萨行的秘密》', 'Khenpo of Dzongsar Khamje Shedra (its former head); author of commentaries on the Madhyamakāvatāra and Bodhicaryāvatāra'],
    ['རྫོང་གསར་ཁམས་བྱེ་བཤད་གྲྭ།', '宗萨康谢五明佛学院', 'Dzongsar Khamje Shedra'], null,
    [{ t: '台大佛学数位图书馆：作者资料', u: 'https://buddhism.lib.ntu.edu.tw/en/author/authorinfo.jsp?ID=+163591' }]);
  L('kartse', 'ka', null, [], null, 0,
    ['མཁན་པོ་ཀརྨ་ཚེ་དབང་། (མཁན་པོ་དཀར་ཚེ།)', '堪布尕玛才旺（堪布尕才）', 'Khenpo Karma Tsewang (Khenpo Kartse)'],
    ['འཇའ་པ་དགོན་གྱི་མཁན་པོ།', '公雅寺堪布', 'Khenpo of Japa (Gongya) Monastery'],
    ['འཇའ་པ་དགོན།', '公雅寺', 'Japa (Gongya) Monastery'],
    ['༢༠༡༣ ལོའི་ཟླ་ ༡༢ ཚེས་ ༦ ལ་ཁྲིན་ཏུའུ་ནས་འཛིན་བཟུང་བྱས། ལོ་གཉིས་དང་ཕྱེད་ཀའི་ཁྲིམས་ཐག་བཅད། ༢༠༡༦ ལོར་གློད་གྲོལ་བཏང་། དེའི་རྗེས་ཀྱི་གནས་ཚུལ་མི་གསལ།',
     '2013年12月6日在成都被拘，判刑两年半，2016年年中刑满获释；当时流亡方面消息称其未获准返寺。此后近况未详。',
     'Detained in Chengdu on 6 December 2013 and sentenced to two and a half years; released in mid-2016, when exile sources said he had not been allowed back to his monastery. Nothing later was found.'],
    [{ t: 'tibet.net (2016)', u: 'https://tibet.net/?p=86496' }, { t: 'ICT (2016)', u: 'https://savetibet.org/?p=19204' }],
    { cn: true, loc: { bo: 'མཚོ་སྔོན། ཡུལ་ཤུལ། ནང་ཆེན། (ད་ལྟའི་གནས་ཚུལ་མི་གསལ།)', zh: '青海玉树囊谦（近况未详）', en: 'Nangchen, Yushu, Qinghai (current situation unknown)' } });
  L('ragya_tenpa', 'ge', null, [], null, 1,
    ['བློ་བཟང་བསྟན་པ། (བསྟན་པ་རྒྱ་མཚོ།)', '洛桑丹巴（丹巴嘉措）', 'Lobsang Tenpa (Tenpa Gyatso)'],
    ['རྭ་རྒྱ་དགོན་གྱི་མཁན་ཟུར།', '拉加寺前任堪布', 'Former abbot of Ragya Monastery'],
    ['རྭ་རྒྱ་དགོན།', '拉加寺', 'Ragya Monastery'],
    ['《བོད་ཀྱི་དུས་བབ་》ཀྱི་གནས་ཚུལ་ལྟར་ན། ༢༠༢༥ ལོའི་ཟླ་ ༥ པར་འཛིན་བཟུང་བྱས་ཤིང་། ལོ་ལྔའི་ཁྲིམས་ཐག་བཅད་དེ་ཟི་ལིང་དུ་བསྐྱལ་ཟེར།',
     '据《西藏时报》消息（经ANI转述），2025年5月被拘，其后据称被判五年并移送西宁服刑。',
     'According to Tibet Times as relayed by ANI, detained in May 2025 and later reportedly sentenced to five years and moved to a prison in Xining.'],
    [{ t: 'ANI / Devdiscourse', u: 'https://www.devdiscourse.com/article/international/3995753-former-tibetan-abbot-reportedly-detained-sentenced-to-five-years-in-prison-by-china' }],
    { cn: true, loc: { bo: 'མཚོ་སྔོན། མགོ་ལོག རྨ་ཆེན། (ཟི་ལིང་དུ་བཙོན་འཇུག་ཟེར།)', zh: '青海果洛玛沁；据报在西宁服刑', en: 'Machen, Golog, Qinghai; reportedly imprisoned in Xining' } });
  L('kunchok_choedak', 'ge', null, [], null, 1,
    ['དཀོན་མཆོག་ཆོས་གྲགས།', '贡却曲扎', 'Kunchok Choedak'],
    ['ཧོར་གཙང་ཀིརྟི་དགོན་གྱི་མཁན་ཚབ་དང་དཔེ་ཁྲིད་དགེ་རྒན།', '霍尔仓格尔登寺代理堪布、经师（2021年起）', 'Acting abbot and scriptural teacher of Hor Tsang Kirti Monastery (from 2021)'],
    ['ཧོར་གཙང་ཀིརྟི་དགོན།', '霍尔仓格尔登寺', 'Hor Tsang Kirti Monastery'],
    ['བོད་མིའི་སྒྲིག་འཛུགས་ཀྱི་ ༢༠༢༦ ལོའི་གནས་ཚུལ་ལྟར་ན། ༢༠༢༤ ལོའི་ཟླ་ ༡༢ པར་བསང་ཆུ་རྫོང་ནས་འཛིན་བཟུང་བྱས་ཤིང་། དེ་ནས་གར་ཡོད་མི་གསལ།',
     '据藏人行政中央2026年消息，2024年12月在夏河县被拘押，其后下落不明。',
     'The Central Tibetan Administration reported in 2026 that he was detained in Sangchu (Xiahe) County in December 2024 and had not been heard of since.'],
    [{ t: 'tibetoffice.org (2026)', u: 'https://tibetoffice.org/?p=9776' }],
    { cn: true, loc: { bo: 'ཀན་སུའུ། ཀན་ལྷོ། བསང་ཆུ། (གར་ཡོད་མི་གསལ།)', zh: '甘肃甘南夏河（下落不明）', en: 'Sangchu (Xiahe), Kanlho, Gansu (whereabouts unknown)' } });

  /* ---------- Additions and corrections from Tibetan-language sources (Jan 2027) ---------- */
  var TT = 'https://tibettimes.net/?s=';
  var MDPI = { t: 'Religions 13(1):16 (2022)', u: 'https://mdpi.com/2077-1444/13/1/16' };
  function find(id) { for (var i = 0; i < A.leaders.length; i++) { if (A.leaders[i].id === id) return A.leaders[i]; } return null; }
  function drop(id) { A.leaders = A.leaders.filter(function (p) { return p.id !== id; }); }

  P('dolpo', 29.0, 83.0, false, 'res', ['དོལ་པོ།', '多波', 'Dolpo'], A.places.kathmandu.r);
  P('dawu', 30.98, 101.12, true, 'res', ['རྟའུ།', '道孚', 'Dawu'], R.sc);

  /* Gelug abbots in exile */
  L('sera_jey_abbot', 'ge', 'bylakuppe', [], null, 1,
    ['སེར་བྱེས་མཁན་རིན་པོ་ཆེ་དགེ་བཤེས་བཀྲ་ཤིས་ཚེ་ཐར།', '色拉杰堪布·格西扎西才塔', 'Sera Jey Khen Rinpoche Geshe Tashi Tsethar'],
    ['སེ་ར་བྱེས་གྲྭ་ཚང་གི་མཁན་པོ།', '色拉寺杰扎仓住持（堪仁波切）', 'Abbot of Sera Jey'],
    ['སེ་ར་བྱེས་གྲྭ་ཚང་།', '色拉寺杰扎仓', 'Sera Jey'], null,
    [{ t: 'serajeymonastery.org (Nov 2026)', u: 'https://www.serajeymonastery.org/' }]);
  L('sera_mey_abbot', 'ge', 'bylakuppe', [], null, 0,
    ['སེར་སྨད་མཁན་པོ་བཀྲ་ཤིས་ཚེ་རིང་།', '色拉麦堪布·扎西次仁', 'Sera Mey Abbot Tashi Tsering'],
    ['སེ་ར་སྨད་གྲྭ་ཚང་གི་མཁན་པོ། (༢༠༢༤ ལོའི་ཟླ་དང་པོའི་གནས་ཚུལ་ལྟར།)', '色拉寺麦扎仓住持（据2024年1月报道）', 'Abbot of Sera Mey (as reported in January 2024)'], SERAMEY, null,
    [{ t: 'བོད་ཀྱི་དུས་བབ། (2024)', u: TT + 'སེར་སྨད' }]);
  L('gomang_abbot', 'ge', 'mundgod', [], null, 1,
    ['སྒོ་མང་མཁན་རིན་པོ་ཆེ་དགེ་བཤེས་འཇིགས་མེད་རྒྱ་མཚོ།', '果芒堪布·格西晋美嘉措', 'Gomang Khen Rinpoche Geshe Jigme Gyatso'],
    ['འབྲས་སྤུངས་སྒོ་མང་གྲྭ་ཚང་གི་མཁན་རབས་གྱ་གཅིག་པ།', '哲蚌寺果芒扎仓第八十一任住持', '81st Abbot of Drepung Gomang'],
    ['འབྲས་སྤུངས་སྒོ་མང་གྲྭ་ཚང་།', '哲蚌寺果芒扎仓', 'Drepung Gomang'], null,
    [{ t: 'drepunggomang.org (Dec 2026)', u: 'https://www.drepunggomang.org/' }]);
  L('tashilhunpo_abbot', 'ge', 'bylakuppe', ['tashilhunpo'], null, 1,
    ['བཀྲས་ལྷུན་མཁན་རིན་པོ་ཆེ་དཀའ་ཆེན་བློ་བཟང་ཤེས་རབ།', '扎什伦布堪布·噶钦洛桑谢拉', 'Tashi Lhunpo Khen Rinpoche Kachen Lobsang Sherab'],
    ['གདན་ས་བཀྲ་ཤིས་ལྷུན་པོའི་མཁན་རབས་དྲུག་པ། (༢༠༢༦ ལོའི་ཟླ་ ༧ པར་ཁྲི་འདོན།)', '扎什伦布寺（拜拉库比）第六任住持，2026年7月升座', '6th Abbot of Tashi Lhunpo Monastery, Bylakuppe; enthroned July 2026'],
    ['བཀྲ་ཤིས་ལྷུན་པོ།', '扎什伦布寺（拜拉库比）', 'Tashi Lhunpo Monastery, Bylakuppe'], null,
    [{ t: 'RFA བོད་སྐད། (2026-07-27)', u: 'https://www.rfa.org/tibetan/video/2026/07/27/18fef8b5-eb9a-4e20-bb5b-e8343e6cba2b/' }]);
  L('thamthog', 'ge', null, [], 1951, 1,
    ['ཁྲོམ་ཐོག་རིན་པོ་ཆེ།', '充拓仁波切', 'Thamthog (Thromthog) Rinpoche'],
    ['རྣམ་རྒྱལ་གྲྭ་ཚང་གི་མཁན་ཟུར། (ལོ་བཅུ་དྲུག་རིང་མཁན་པོ་གནང་།)', '尊胜寺前任住持（任职十六年，至2025年底）', 'Former abbot of Namgyal Monastery (sixteen years in office, to late 2025)'],
    ['རྣམ་རྒྱལ་གྲྭ་ཚང་།', '尊胜寺', 'Namgyal Monastery'], null,
    [{ t: 'བང་ཆེན། (Dec 2025)', u: 'https://bangchen.net/?s=མཁན་པོ' }],
    { cn: false, loc: { bo: 'རྒྱ་གར་དང་ཨི་ཏ་ལི། (ད་ལྟའི་བཞུགས་གནས་མ་ངེས།)', zh: '印度／意大利（现驻地未核）', en: 'India / Italy (current base not checked)' } });

  /* Nyingma, Sakya and Bon khenpos outside China */
  L('sonam_tenphel', 'ny', 'dharamsala', [], null, 1,
    ['མཁན་པོ་བསོད་ནམས་བསྟན་འཕེལ།', '堪布索南丹培', 'Khenpo Sonam Tenphel'],
    ['བོད་མི་མང་སྤྱི་འཐུས་ལྷན་ཚོགས་ཀྱི་ཚོགས་གཞོན། (༢༠༢༦ ལོའི་ཟླ་ ༥ པ་ནས།)', '西藏人民议会副议长（2026年5月当选）；宁玛派堪布', 'Deputy Speaker of the Tibetan Parliament-in-Exile (elected May 2026); Nyingma khenpo'], null, null,
    [{ t: 'RFA བོད་སྐད། (2026-05-31)', u: 'https://rfa.org/tibetan/exile/2026/05/31/dolma-tsering-teykhang-becomes-the-first-female-speaker-of-tibetan-parliament/' }]);
  L('sonam_tsewang', 'ny', 'kathmandu', [], null, 1,
    ['མཁན་པོ་བསོད་ནམས་ཚེ་དབང་།', '堪布索南才旺', 'Khenpo Sonam Tsewang'],
    ['རྣམ་གྲོལ་གླིང་སྔ་འགྱུར་མཐོ་སློབ་ཀྱི་མཁན་པོ།', '南卓林宁玛高级佛学院堪布；现于尼泊尔 Abiding Heart Education 任教', 'Khenpo of the Ngagyur Nyingma Institute, Namdroling; now lectures at Abiding Heart Education in Nepal'], null, null,
    [RW('Khenpo_Sonam_Tsewang')]);
  L('gyurme_tsultrim', 'ny', 'kathmandu', [], null, 0,
    ['མཁན་པོ་འགྱུར་མེད་ཚུལ་ཁྲིམས།', '堪布久美楚臣', 'Khenpo Gyurme Tsultrim'],
    ['ཞེ་ཆེན་དགོན་གྱི་མཁན་པོ།', '雪谦寺堪布', 'Khenpo of Shechen Monastery'],
    ['ཞེ་ཆེན་བསྟན་གཉིས་དར་རྒྱས་གླིང་།', '雪谦寺（博达）', 'Shechen Monastery, Boudha'], null,
    [{ t: 'shechen.org', u: 'https://shechen.org/spiritual-development/teachers/' }]);
  L('yeshe_gyaltsen', 'ny', 'kathmandu', [], null, 0,
    ['མཁན་པོ་ཡེ་ཤེས་རྒྱལ་མཚན།', '堪布益西坚赞', 'Khenpo Yeshe Gyaltsen'],
    ['ཞེ་ཆེན་དགོན་གྱི་མཁན་པོ།', '雪谦寺堪布', 'Khenpo of Shechen Monastery'],
    ['ཞེ་ཆེན་བསྟན་གཉིས་དར་རྒྱས་གླིང་།', '雪谦寺（博达）', 'Shechen Monastery, Boudha'], null,
    [{ t: 'shechen.org', u: 'https://shechen.org/spiritual-development/teachers/' }]);
  L('dechen_paldron', 'ny', 'dehradun', ['mindrolling'], null, 1,
    ['སྨིན་གླིང་རྗེ་བཙུན་བདེ་ཆེན་དཔལ་སྒྲོན།', '敏林杰尊德千巴准', 'Minling Jetsün Dechen Paldrön'],
    ['སྨིན་གླིང་ཁྲི་ཆེན་སྐུ་ཕྲེང་བཅུ་གཅིག་པའི་སྲས་མོ།', '第十一世敏珠林赤钦之女；敏珠林传承持有者', 'Daughter of the 11th Mindrolling Trichen; holder of the Mindrolling lineage'],
    ['ཨོ་རྒྱན་སྨིན་གྲོལ་གླིང་།', '敏珠林寺（德拉敦）', 'Mindrolling Monastery, Dehradun'], null,
    [{ t: 'mindrolling.org (Dec 2026)', u: 'https://www.mindrolling.org/' }]);
  L('choying_dorjee', 'sa', 'bir', [], 1974, 0,
    ['མཁན་པོ་ཆོས་དབྱིངས་རྡོ་རྗེ།', '堪布却英多吉', 'Khenpo Chöying Dorjee'],
    ['རྫོང་གསར་བཤད་གྲྭའི་མཁན་པོ། (༢༠༡༣ ནས་ལོ་གསུམ་རིང་འགོ་འཛིན་གནང་།)', '宗萨佛学院（炯达拉）堪布，1999年起任教，2013年起任院长三年', 'Khenpo at Dzongsar Institute, Chauntra, teaching since 1999; principal for three years from 2013'],
    ['རྫོང་གསར་མཁྱེན་བརྩེ་ཆོས་ཀྱི་བློ་གྲོས་བཤད་གྲྭ།', '宗萨钦哲确吉罗卓佛学院（炯达拉）', 'Dzongsar Khyentse Chökyi Lodrö Institute, Chauntra'], null,
    [RW('Khenpo_Chöying_Dorjee')]);
  L('nyima_kunkhyab', 'bon', 'dolpo', [], null, 1,
    ['མཁན་པོ་ཉི་མ་ཀུན་ཁྱབ།', '堪布尼玛更恰', 'Khenpo Nyima Kunkhyab'],
    ['བར་གླེ་གཡུང་དྲུང་ཤུག་ཚལ་དགོན་གྱི་མཁན་པོ།', '巴勒雍仲秀采寺堪布；2026年1月出任尼泊尔一佛教发展机构主席', 'Khenpo of Barle Yungdrung Shugtsal Monastery; named chair of a Nepalese Buddhist development body in January 2026'],
    ['བར་གླེ་གཡུང་དྲུང་ཤུག་ཚལ་དགོན།', '巴勒雍仲秀采寺（下多波）', 'Barle Yungdrung Shugtsal Monastery, Lower Dolpo'], null,
    [{ t: 'བོད་ཀྱི་དུས་བབ། (2026-01-15)', u: TT + 'མཁན་པོ' }]);

  /* inside China */
  L('lungtok', 'ny', 'dawu', [], 1953, 0,
    ['སྤྲུལ་སྐུ་ལུང་རྟོགས།', '龙多活佛', 'Tulku Lungtok'],
    ['བླ་རུང་སྒར་གྱི་དགེ་འདུན་ལ་དབང་བསྐུར་གནང་མྱོང་བའི་བླ་མ།', '曾为喇荣僧众传授灌顶的上师；主要驻道孚', 'Has conferred empowerments on the Larung saṅgha; lives mainly in Dawu'],
    ['རྟའུ་མདོ་སྔགས་དགོན།', '道孚·多昂寺（音译）', 'Do Ngak Monastery, Dawu'], null, [MDPI]);

  /* corrections to earlier entries */
  drop('drepung_tripa');   /* the Dalai Lama was installed on the Drepung throne on 24 Dec 2025; the former throne-holder died in Aug 2026 */
  (function () {
    var p;
    if ((p = find('zeekgyab'))) {
      p.n = tri(['ཏྲེ་ཧོར་གཟིག་རྒྱབ་རིན་པོ་ཆེ།', '司嘉仁波切', 'Trehor Zeekgyab Rinpoche']);
      p.t = tri(['གདན་ས་བཀྲ་ཤིས་ལྷུན་པོའི་མཁན་ཟུར།', '扎什伦布寺（拜拉库比）前任住持（2022年时在任）', 'Former abbot of Tashi Lhunpo Monastery, Bylakuppe (in office in 2022)']);
      p.seats = [];
      p.src = [{ t: 'བང་ཆེན། (2022)', u: 'https://bangchen.net/?s=མཁན་པོ' }];
    }
    if ((p = find('gungthang'))) {
      p.n = tri(['གུང་ཐང་བློ་བཟང་འཇམ་དབྱངས་དགེ་ལེགས་བསྟན་པའི་མཁན་ཆེན།', '第七世贡唐仓·洛桑嘉央格勒丹贝堪钦', '7th Gungthang Lobsang Jamyang Gelek Tenpai Khenchen']);
      p.note = tri(['༢༠༢༣ ལོའི་ཟླ་ ༩ པར་དུས་འཁོར་དབང་ཆེན་གནང་བའི་གནས་ཚུལ་ཐོན།', '据《西藏时报》2023年9月报道，曾传授时轮金刚灌顶。', 'Tibet Times reported in September 2023 that he had given a Kālacakra empowerment.']);
      p.src = [{ t: 'བོད་ཀྱི་དུས་བབ། (2023-09-13)', u: TT + 'མཁན་ཆེན' }];
    }
    if ((p = find('tenzin_gyatso_l'))) {
      p.b = 1968;
      p.t = tri(['བླ་རུང་སྒར་གྱི་དགེ་རྒན་ཆེན་མོ། མི་རབས་གཉིས་པའི་ཐུགས་སྲས།', '喇荣五明佛学院主要传法上师；“第二代心子”，曾为僧众传授灌顶', 'Senior teacher at Larung Gar; a “second-generation heart son” who has conferred empowerments there']);
      p.src = [MDPI];
    }
    if ((p = find('asong'))) {
      p.b = 1975;
      p.src = [MDPI];
    }
    if ((p = find('kartse'))) {
      p.t = tri(['ནང་ཆེན་ཇ་པ་དགོན་གྱི་མཁན་པོ།', '公雅寺堪布', 'Khenpo of Japa (Gongya) Monastery']);
      p.m = tri(['ཇ་པ་དགོན།', '公雅寺', 'Japa (Gongya) Monastery']);
      p.src.push({ t: 'བོད་ཀྱི་དུས་བབ། (2016-07-15)', u: 'https://tibettimes.net/page/2/?s=མཁན་པོ' });
    }
    if ((p = find('ragya_tenpa'))) {
      p.note = tri(['《བོད་ཀྱི་དུས་བབ་》ཀྱི་ ༢༠༢༦ ལོའི་ཟླ་ ༡༠ པའི་གནས་ཚུལ་ལྟར་ན། ༢༠༢༥ ལོའི་ཟླ་ ༥ པར་འཛིན་བཟུང་བྱས་རྗེས་སླར་ཡང་བཟུང་སྟེ་ལོ་ལྔའི་ཁྲིམས་ཐག་བཅད།',
        '据《西藏时报》2026年10月报道，2025年5月被拘后再度被拘，判刑五年；另有报道称已移送西宁服刑。',
        'Tibet Times reported in October 2026 that, after a first detention in May 2025, he was detained again and sentenced to five years; another report says he was moved to a prison in Xining.']);
      p.src.push({ t: 'བོད་ཀྱི་དུས་བབ། (2026-10-17)', u: TT + 'མཁན་ཟུར' });
    }
  })();

  /* ---------- From Tibetan-language sites inside China (amdotibet.cn, Jan 2027) ---------- */
  var AMDO = 'https://amdotibet.cn';
  P('drango', 31.39, 100.68, true, 'res', ['བྲག་འགོ', '炉霍', 'Drango'], R.sc);
  P('minhe', 35.85, 102.8, true, 'res', ['བཀའ་མ་ལོག', '民和', 'Minhe'], R.qh);
  L('tsering_norbu', 'bon', 'drango', [], 1970, 0,
    ['མཁན་པོ་ཚེ་རིང་ནོར་བུ།', '堪布泽仁诺布', 'Khenpo Tsering Norbu'],
    ['བྲག་འགོ་རྫོང་ནང་བསྟན་མཐུན་ཚོགས་ཀྱི་ཚོགས་གཙོ་གཞོན་པ། སི་ཁྲོན་ཞིང་ཆེན་ནང་བསྟན་མཐུན་ཚོགས་ཀྱི་ལས་འཛིན། བོན་གྱི་ལོ་རྒྱུས་ཞིབ་འཇུག་པ།',
     '炉霍县佛教协会副会长；四川省佛教协会理事；苯教史研究者（据2023年12月介绍）',
     'Vice-president of the Drango County Buddhist Association; council member of the Sichuan Buddhist Association; scholar of Bon history (as described in December 2023)'],
    ['གཞི་རིང་དགོན།', '炉霍·西仁寺（音译）', 'Zhiring Monastery, Drango'],
    ['༡༩༧༠ ལོར་བྲག་འགོའི་གཞི་རིང་ལུང་པར་སྐྱེས། ༢༠༡༡ ལོར་གཞི་རིང་དགོན་པའི་བྱམས་བརྩེ་སློབ་གྲྭ་གསར་བཞེངས་གནང་། ༢༠༢༣ ལོའི་ཟླ་ ༡༢ པར་ཁྲེང་ཏུའུ་རུ་དེབ་གསར་གཉིས་འགྲེམས་སྤེལ་བྱས། ཆོས་ལུགས་ནི་ཁོང་གི་བརྩམས་ཆོས་ལ་གཞིགས་ནས་བོན་དུ་བཞག་པ་ཡིན།',
     '1970年生于炉霍西仁沟；2011年创办西仁寺慈爱学校；2023年12月在成都发布两部新著。教派一栏系据其著述内容归入苯教，原文未明言。',
     'Born in 1970 in the Zhiring valley of Drango; founded the Jamtse school of Zhiring Monastery in 2011; launched two new books in Chengdu in December 2023. He is filed under Bon on the strength of his writings; the source does not state his school.'],
    [{ t: 'མཚོ་སྔོན་པོ་དྲ་བ། (2023-12-31)', u: AMDO + '/special/whlt/2023-12-31/15720.html' }]);
  L('tsetan_khenpo', 'ge', 'minhe', [], 1965, 0,
    ['ཚེ་ཏན་མཁན་པོ་ངག་དབང་བློ་བཟང་བསྟན་པའི་རྒྱལ་མཚན།', '才旦堪布·阿旺洛桑丹贝坚赞', 'Tsetan Khenpo Ngawang Lobsang Tenpai Gyaltsen'],
    ['ཚེ་ཏན་མཁན་པོ་སྐུ་ཕྲེང་བཅུ་བཞི་པ།', '第十四世才旦堪布（据2009年介绍，近况未核）', '14th Tsetan Khenpo (as described in 2009; not re-checked since)'],
    ['ཚེ་ཏན་དགོན།', '才旦寺', 'Tsetan Monastery'], null,
    [{ t: 'མཚོ་སྔོན་པོ་དྲ་བ། (2009)', u: AMDO + '/personage/xz/2019-11-01/8705.html' }]);
  (function () {
    var p = find('sodargye');
    if (p) {
      p.n.bo = 'མཁན་པོ་བསོད་དར་རྒྱས། (བསོད་ནམས་དར་རྒྱས།)';
      p.src.push({ t: 'མཚོ་སྔོན་པོ་དྲ་བ།', u: AMDO + '/personage/xz1/2019-11-01/8617.html' });
    }
  })();

  (function () {
    var p = find('dongbao');
    if (p) {
      p.b = 1968;
      p.t = tri(['ཀྲུང་གོ་ནང་བསྟན་མཐུན་ཚོགས་ཀྱི་ཚོགས་གཙོ་གཞོན་པ། ལི་ཅང་གྲོང་ཁྱེར་ནང་བསྟན་མཐུན་ཚོགས་ཀྱི་ཚོགས་གཙོ། ཀརྨ་བཀའ་བརྒྱུད།', '中国佛教协会副会长；丽江市佛教协会会长、丽江市政协副主席；噶玛噶举', 'Vice-president of the Buddhist Association of China; president of the Lijiang Buddhist Association and vice-chair of the Lijiang CPPCC; Karma Kagyu']);
      p.note = tri(['༡༩༦༨ ལོའི་ཟླ་ ༡༢ པར་སྐྱེས། ༡༩༨༩ ལོར་རབ་ཏུ་བྱུང་། ཁུངས་གཞན་དུ་ ༡༩༦༧ ལོར་སྐྱེས་པར་བཀོད།', '微信百科记为1968年12月生、1989年出家、四川甘孜人；另有资料记为1967年生。', 'WeChat Baike gives his birth as December 1968, ordination in 1989 and origin in Kardze, Sichuan; another source gives 1967.']);
      p.src.push({ t: '微信百科', u: 'https://baike.weixin.qq.com/v101517994.htm' });
    }
  })();

  /* keep the list grouped by school in the order of A.schools, first tranche first */
  var order = {};
  A.schools.forEach(function (s, i) { order[s.id] = i; });
  A.leaders.forEach(function (p, i) { p._i = i; });
  A.leaders.sort(function (a, b) { return order[a.s] - order[b.s] || a._i - b._i; });

  /* about text for the enlarged roster */
  var n = A.leaders.length;
  var bn = String(n).replace(/[0-9]/g, function (d) { return String.fromCharCode(0x0F20 + (+d)); });
  A.about.bo = [
    '༢༠༢༧ ལོའི་ཟླ་ ༡ ཚེས་ ༢ བར་གྱི་གནས་ཚུལ། ཆོས་ལུགས་ཁག་གི་དབུ་འཛིན་དང་། གདན་ས་འཛིན་མཁན། སྤྲུལ་སྐུ་གཙོ་བོ། དགོན་ཆེན་གྱི་མཁན་པོ། མཁན་པོ་གྲགས་ཅན་བཅས་མི་གྲངས་ ' + bn + ' བཀོད་ཡོད། རྒྱལ་ནང་དུ་དེབ་སྐྱེལ་བྱས་པའི་སྤྲུལ་སྐུ་ཁོ་ན་སྟོང་ཕྲག་ལས་བརྒལ་བས། འདི་ནི་ཚང་མ་འདུས་པའི་མིང་ཐོ་མིན། སྤྱི་བསྒྲགས་ཡིག་ཆར་བརྟེན་ནས་ཤེས་ཐུབ་པ་ཁོ་ན་བཀོད་ཡོད།',
    A.about.bo[1],
    'ཡང་སྲིད་ངོས་འཛིན་ལ་མི་མཐུན་པ་ཡོད་པ་རྣམས་ (པཎ་ཆེན། ཀརྨ་པ། ཁམས་སྤྲུལ། འཇམ་མགོན་ཀོང་སྤྲུལ། རྭ་སྒྲེང་། ལྕང་སྐྱ་སོགས་) ལ་ངོས་འཛིན་གནང་མཁན་སོ་སོར་གསལ་བར་བྲིས་ཡོད།',
    '✓ ནི་ ༢༠༢༥–༢༠༢༦ ལོའི་ཡིག་ཆར་གཞིགས་ནས་ར་སྤྲོད་བྱས་པ་དང་། ◦ ནི་སྤྱིར་བཏང་གི་དཔྱད་གཞིའི་ཡིག་ཆར་བརྟེན་ནས་བསྐྱར་ཞིབ་མ་བྱས་པ་ཡིན་པས་འགན་འཁྲི་དང་བཞུགས་གནས་འགྱུར་ཡོད་སྲིད། དགོན་པའི་ས་ཚིགས་ནི་ཧ་ལམ་ཙམ་ཡིན། བོད་ཡིག་གི་མིང་འགའ་ཞིག་སྒྲ་སྒྱུར་ཡིན་པས་ཞུ་དག་དགོས།',
    'རྒྱལ་ནང་གི་མི་སྣ་འགའ་ཞིག་ལ་འཛིན་བཟུང་ངམ་ཁྲིམས་ཐག་བཅད་པའི་གནས་ཚུལ་བཀོད་ཡོད། དེ་དག་ལ་ཁུངས་དང་དུས་ཚོད་གསལ་བར་བྲིས་ཡོད་ཀྱང་། རང་ཚུགས་ཀྱིས་ར་སྤྲོད་བྱེད་ཐུབ་མེད།',
    '༢༠༢༧ ལོའི་ཟླ་དང་པོའི་ཁ་སྣོན་རྣམས་བོད་ཡིག་གི་ཁུངས་ལ་བརྟེན་ཡོད་དེ། 《བོད་ཀྱི་དུས་བབ།》དང་། ཨེ་ཤེ་ཡ་རང་དབང་རླུང་འཕྲིན་ཁང་གི་བོད་སྐད་སྡེ་ཚན། བང་ཆེན། ཁ་བརྡ། དགོན་སྡེ་ཁག་གི་དྲ་ཚིགས་བཅས་ཡིན། རྒྱལ་ནང་གི་བོད་ཡིག་དྲ་ཚིགས་ཁྲོད་མཚོ་སྔོན་པོ་དྲ་བ་ཁོ་ན་འཚོལ་བཤེར་བྱེད་ཐུབ་ཅིང་། གཞན་ཕལ་ཆེ་བར་འདི་ནས་བལྟ་ཐབས་མ་བྱུང་།'
  ];
  A.about.zh = [
    '截至2027年1月2日。收录各派法王、法座持有者、主要活佛、大寺住持与知名堪布共' + n + '位。仅境内登记在册的活佛即逾千位，且没有附驻地的公开总名录，故本图只收公开资料可查者，并非完整名录。',
    A.about.zh[1],
    '转世认定存在分歧者（班禅、噶玛巴、康祖、蒋贡康楚、热振、章嘉等），条目中分别注明认定方。',
    '✓ 表示已据2025–2026年的公开资料核对；◦ 表示依据通行资料、未逐条复核，任职与驻地可能已有变动。寺院坐标为近似值。藏文人名、寺名中无通行写法者为音译，尚待校订。',
    '境内个别条目记有被拘押或判刑的报道，均注明来源与时间；这些消息出自流亡方面与人权机构，本图无法独立核实。',
    '2027年1月的增补参考了藏文来源：《西藏时报》（བོད་ཀྱི་དུས་བབ།）、自由亚洲电台藏语部、བང་ཆེན། 与 ཁ་བརྡ།，以及各寺院官网。境内藏文网站中，只有青海湖网（མཚོ་སྔོན་པོ་དྲ་བ། amdotibet.cn）可以站内检索，其余多数从这里无法访问。'
  ];
  A.about.en = [
    'Status as of 2 January 2027. The map lists ' + n + ' heads of schools, throne-holders, principal tulkus, abbots of major monasteries and well-known khenpos. Registered tulkus inside China alone number well over a thousand and no public register gives their bases, so this covers only people who can be traced in public sources. It is not a complete register.',
    A.about.en[1],
    'Where a recognition is disputed (Panchen Lama, Karmapa, Khamtrul, Jamgön Kongtrul, Reting, Changkya and others), the entry names the recognising side.',
    '✓ marks entries checked against sources dated 2025–26; ◦ marks entries taken from standard references and not re-checked, so posts and bases may have changed. Monastery coordinates are approximate. Tibetan spellings without an established form are phonetic and need proofreading.',
    'A few entries inside China record a reported detention or sentence. Each names its source and date; these reports come from exile and rights organisations and could not be checked independently.',
    'The January 2027 additions draw on Tibetan-language sources: Tibet Times (Bod kyi dus bab), Radio Free Asia’s Tibetan service, Bangchen and Khabdha, alongside monastery websites. Of the Tibetan-language sites inside China, only amdotibet.cn could be searched; most others were unreachable from here.'
  ];
})();
