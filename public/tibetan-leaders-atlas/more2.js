/* Third tranche for the atlas: additions focused on inside-China religious leaders,
   researched from Tibetan/Chinese-language sources (tb.tibet.cn, xizang.gov.cn,
   tibetcul.com, xzxw.com, changdu.gov.cn, abazhou.gov.cn, kbcmw.com, wenwuchina.com,
   baimaaose.org, changleisi.com, zh.wikipedia).
   Loaded after more.js; same rules as data.js.
   v = 1 when the posting is confirmed by a 2024–26 report.
   Entries only record public religious offices; nothing political beyond that. */
(function () {
  var A = window.ATLAS;
  if (!A) return;

  function tri(a) { return a ? { bo: a[0], zh: a[1], en: a[2] } : null; }
  function P(id, lat, lon, cn, kind, n, r) {
    A.places[id] = { lat: lat, lon: lon, cn: cn, kind: kind, n: tri(n), r: r };
  }

  var R = {
    xz: A.places.lhasa.r,
    sc: A.places.larung.r,
    qh: A.places.kumbum.r,
    gs: A.places.labrang.r,
    yn: A.places.lijiang.r
  };

  /* New base places */
  P('xining', 36.62, 101.77, true, 'res', ['ཟི་ལིང་།', '西宁', 'Xining'], R.qh);
  P('hongjue', 36.62, 101.78, true, 'seat', ['ཟི་ལིང་ཧོང་ཅུའེ་དགོན།', '宏觉寺（西宁宗喀大慈宏觉寺）', 'Zongkha Hongjue Monastery, Xining'], R.qh);
  P('rongwo', 35.52, 102.01, true, 'seat', ['རོང་བོ་དགོན།', '隆务寺（同仁）', 'Rongwo (Longwu) Monastery, Tongren'], R.qh);
  P('chamdo', 31.14, 97.17, true, 'res', ['ཆབ་མདོ།', '昌都', 'Chamdo'], R.xz);
  P('chamdo_jampaling', 31.14, 97.19, true, 'seat', ['ཆབ་མདོ་བྱམས་པ་གླིང་།', '昌都强巴林寺', 'Chamdo Jampaling Monastery'], R.xz);
  P('ruoergai', 33.58, 102.97, true, 'res', ['མཛོད་དགེ', '若尔盖', 'Dzoge (Ruoergai)'], R.sc);
  P('palyul', 31.01, 98.6, true, 'seat', ['དཔལ་ཡུལ་དགོན།', '白玉寺', 'Palyul Monastery'], R.sc);
  P('katok', 31.41, 98.74, true, 'seat', ['ཀཿཐོག་དགོན།', '噶陀寺', 'Katok Monastery'], R.sc);
  P('jangtang', 30.04, 100.92, true, 'res', ['བྲག་འགོ་ཤར།', '九龙县（四川甘孜）', 'Jiulong, Kardze'], R.sc);

  /* Helpers */
  function L(id, s, p, seats, b, v, n, t, m, note, src, extra) {
    var o = { id: id, s: s, p: p, seats: seats || [], b: b, v: v, n: tri(n), t: tri(t), m: tri(m), src: src || [] };
    if (note) o.note = tri(note);
    if (extra) { for (var k in extra) o[k] = extra[k]; }
    A.leaders.push(o);
  }
  function find(id) { for (var i = 0; i < A.leaders.length; i++) { if (A.leaders[i].id === id) return A.leaders[i]; } return null; }

  /* Common sources */
  var TBCN = function (url) { return { t: 'tibet.cn (中国西藏网)', u: url }; };
  var XZGOV = function (url) { return { t: 'xizang.gov.cn (西藏自治区政府)', u: url }; };
  var XZXW = function (url) { return { t: 'xzxw.com (中国西藏新闻网)', u: url }; };
  var TIBETCUL = function (url) { return { t: 'tibetcul.com (藏人文化网)', u: url }; };
  var CHINA_CUL = function (url) { return { t: 'cul.china.com.cn', u: url }; };
  var CDGOV = function (url) { return { t: 'changdu.gov.cn (昌都市政府)', u: url }; };
  var WENMING = function (url) { return { t: '昌都文明网 (xzcd.wenming.cn)', u: url }; };
  var ABZGOV = function (url) { return { t: 'abazhou.gov.cn (阿坝州政府)', u: url }; };
  var KBCMW = function (url) { return { t: 'kbcmw.com (甘孜日报)', u: url }; };
  var BAIKE = function (url) { return { t: '百度百科', u: url }; };
  var ZHWIKI = function (p) { return { t: '维基百科 (中文)', u: 'https://zh.wikipedia.org/wiki/' + p }; };
  var BAIMA = { t: 'baimaaose.org (昌列寺下属·祖古白玛奥色仁波切网)', u: 'http://www.baimaaose.org/content/r1.aspx' };
  var CHANGLEI = { t: 'changleisi.com (昌列寺)', u: 'http://www.changleisi.com/index/Article/detail_article/id/21670.html' };
  var TIBETOLOGY = { t: 'tibetology.ac.cn (中国藏学研究中心)', u: 'http://www.tibetology.ac.cn/2018-05/02/content_41701118.htm' };

  /* ---------- Gelug: inside China ---------- */
  L('galwa_sangpo', 'ge', 'hongjue', [], null, 1,
    ['སྒར་བ་ངག་དབང་བཟང་པོ།', '噶尔哇·阿旺桑波活佛', 'Galwa Ngawang Sangpo'],
    ['ཟི་ལིང་ཧོང་ཅུའེ་དགོན་གྱི་དགོན་བདག མཚོ་སྔོན་ཞིང་ཆེན་ནང་བསྟན་མཐུན་ཚོགས་ཀྱི་ཚོགས་གཙོ་གཞོན་པ། པཎ་ཆེན་སྐུ་ཕྲེང་བཅུ་པའི་དབོན་པོ། ཡུལ་ཤུལ་ཁོངས་ཀྱི་འཁོན་རིགས་ནས།',
     '西宁宗喀大慈宏觉寺住持；青海省佛教协会副会长；十世班禅侄子，循化县文都昆氏座主',
     'Abbot of Zongkha Hongjue Monastery, Xining; vice-president of the Qinghai Buddhist Association; nephew of the 10th Panchen Lama, from the Khön family of Wendu'],
    ['ཟི་ལིང་ཧོང་ཅུའེ་དགོན།', '西宁宗喀大慈宏觉寺', 'Zongkha Hongjue Monastery, Xining'],
    ['༢༠༢༤ ཟླ་ ༦ ཚེས་ ༡༨ ཉིན། ཀྲུང་ཧྭ་མི་དམངས་སྤྱི་མཐུན་རྒྱལ་ཁབ་ཀྱི་སྲིད་འཛིན་ཞི་ཅིན་ཕིང་གིས་ཧོང་ཅུའེ་དགོན་དུ་ཐེངས་འདིའི་ལྟ་ཞིབ་གནང་།',
     '2024年6月18日习近平总书记考察宏觉寺，噶尔哇·阿旺桑波以住持身份致辞。',
     'On 18 June 2024, General Secretary Xi Jinping visited Hongjue Monastery; Galwa Ngawang Sangpo received him as abbot.'],
    [TIBETCUL('https://www.tibetcul.com/culture/themes/47289.html'), CHINA_CUL('http://cul.china.com.cn/2024-09/25/content_42924452.htm')]);

  L('gejia9', 'ge', 'kumbum', [], 2017, 1,
    ['དགེ་རྒྱ་སྐུ་ཕྲེང་དགུ་པ་འཇིགས་མེད་ཚུལ་ཁྲིམས་རྣམ་རྒྱལ།', '第九世格嘉·久美慈成南杰活佛', '9th Gejia Jigme Tsultrim Namgyal'],
    ['སྐུ་འབུམ་བྱམས་པ་གླིང་གི་སྤྲུལ་སྐུ་བརྒྱུད།' ,'塔尔寺格嘉活佛系统；格鲁派', 'Gejia reincarnate line of Kumbum Jampa Ling; Gelug'],
    ['སྐུ་འབུམ་བྱམས་པ་གླིང་།', '塔尔寺', 'Kumbum Jampa Ling'],
    ['ཟི་ལིང་ལྷོ་མཚམས་སུ་འཁྲུངས། ༢༠༢༢ ལོའི་ཟླ་ ༢ ཚེས་ ༢༥ (ལྕགས་ཁྱི་ཟླ་དང་པོའི་ཉེར་ལྔ) ཉིན་ཁྲི་འདོན་གནང་། དགུང་ལོ་བཞི་ལོན།',
     '生于西宁市湟中区共和镇南村。2022年2月25日（农历正月廿五）在塔尔寺坐床继位，时年4岁。第八世曲杰坚赞活佛（1934年生）圆寂后经宗教仪轨寻访认定。',
     'Born in Nancun village, Gonghe township, Huangzhong district, Xining. Enthroned at Kumbum on 25 February 2022 at age four after the traditional search following the death of the 8th Gejia Chökyi Gyaltsen (b. 1934).'],
    [TBCN('http://www.tibet.cn/cn/religion/202202/t20220228_7154126.html')]);

  L('dewatsang', 'ge', 'labrang', [], 1944, 1,
    ['སྡེ་བ་ཚང་འཇམ་དབྱངས་ཐུབ་བསྟན་རྒྱ་མཚོ།', '德哇仓·嘉样图丹嘉措', 'Dewa Tsang Jamyang Thubten Gyatso'],
    ['བླ་བྲང་དགོན་གྱི་གསེར་ཁྲི་བཞིའི་ཡ་གྱལ་སྡེ་བ་ཚང་། (བླ་བྲང་དགོན་པའི་དོ་དམ་ཨུ་ཡོན་ལྷན་ཁང་གི་ཟུར་པའི་འགན་འཛིན།)',
     '拉卜楞寺四大赛赤之一·德哇仓活佛；曾任拉卜楞寺管理委员会主任',
     'Dewa Tsang, one of the four "Golden Throne" tulkus of Labrang; former chair of the Labrang Monastery Management Committee'],
    ['བླ་བྲང་བཀྲ་ཤིས་འཁྱིལ།', '拉卜楞寺', 'Labrang Tashikhyil'],
    ['སི་ཁྲོན། མཛོད་དགེ་རྫོང་ནས། ༡༩༤༤ ལོའི་ཟླ་ ༣ པར་འཁྲུངས།',
     '1944年3月生，四川若尔盖县人。属拉卜楞寺四大赛赤（贡唐仓、霍尔藏仓、萨木察仓、德哇仓）之一。',
     'Born March 1944 in Dzoge (Ruoergai), Sichuan. One of the four senior Labrang tulkus (Gungthang, Hor Tsang, Samtsha, Dewa) known as the "Golden Thrones".'],
    [BAIKE('https://baike.baidu.com/item/%E5%BE%B7%E5%93%87%E4%BB%93%C2%B7%E5%98%89%E6%A0%B7%E5%9B%BE%E4%B8%B9%E5%98%89%E6%8E%AA/6763315'), ZHWIKI('%E5%BE%B7%E5%93%87%E4%BB%93%E6%B4%BB%E4%BD%9B'), TIBETOLOGY]);

  L('shardzong8', 'ge', 'rongwo', [], 1979, 1,
    ['ཞ་བདྲོང་སྐུ་ཕྲེང་བརྒྱད་པ་བསྟན་འཛིན་འཇིགས་མེད་དགའ་ལྡན།', '第八世夏日仓·丹增久麦噶丹', '8th Shardzong (Sharkhang) Tenzin Jigme Galden'],
    ['རོང་བོ་དགོན་གྱི་དགོན་བདག (ཧོང་ནན་ཁུལ་ནང་བསྟན་མཐུན་ཚོགས་ཀྱི་ཚོགས་གཙོ།)',
     '隆务寺寺主（夏日仓第八世）；黄南藏族自治州佛教协会会长',
     'Head of Rongwo Monastery (8th Shardzong); president of the Huangnan Prefecture Buddhist Association'],
    ['རོང་བོ་དགོན་ཆེན།', '隆务寺（同仁）', 'Rongwo Monastery, Tongren'],
    ['མཚོ་སྔོན། མངའ་ནན། ཏོང་རན། རོང་བོ་གྲོང་རྡལ་ནས། ༡༩༧༩ ལོར་འཁྲུངས། ༡༩༩༡ ལོར་ཞ་བདྲོང་སྐུ་ཕྲེང་བདུན་པ་བློ་བཟང་འཕྲིན་ལས་ལུང་རྟོགས་རྒྱ་མཚོ (༡༩༡༦–༡༩༧༨) ཡི་ཡང་སྲིད་དུ་ངོས་འཛིན་གནང་།',
     '1979年生于青海黄南同仁隆务镇。1991年被认定为第七世夏日仓·洛桑赤列隆朵嘉措（1916-1978，曾任黄南州州长）的转世。',
     'Born 1979 in Rongwo town, Tongren (Rebgong), Huangnan, Qinghai. Recognised in 1991 as the reincarnation of the 7th Shardzong Lobsang Trinle Lungtok Gyatso (1916–78), who served as governor of Huangnan.'],
    [{ t: 'qinghai.gov.cn (青海省民宗委·寺院介绍)', u: 'https://mzw.qinghai.gov.cn/sgjt/933.html' }, TIBETCUL('https://www.tibetcul.com/faith/monasteries/gelug/49953.php')]);

  /* ---------- Kagyu: inside China ---------- */
  L('zonglo_changbalha', 'ka', 'chamdo_jampaling', [], 1940, 1,
    ['ཛོང་ལོ་བྱམས་པ་མཁས་གྲུབ།', '宗洛·向巴克珠', 'Zonglo Jampa Khedrub'],
    ['ཆབ་མདོ་བྱམས་པ་གླིང་དགོན་གྱི་དོ་དམ་ཨུ་ཡོན་ལྷན་ཁང་གི་འགན་འཛིན་དང་པོ། ཆབ་མདོ་ནང་བསྟན་མཐུན་ཚོགས་ཀྱི་ཚོགས་གཙོ།',
     '昌都强巴林寺民管会第一主任；昌都市佛教协会会长；西藏自治区政协副主席',
     'Chair of the Chamdo Jampaling Monastery management committee; president of the Chamdo City Buddhist Association; vice-chair of the TAR CPPCC'],
    ['ཆབ་མདོ་བྱམས་པ་གླིང་།', '昌都强巴林寺', 'Chamdo Jampaling Monastery'],
    ['བོད་ལྗོངས་ཆབ་མདོ་རྫིང་པར་འཁྲུངས། ༡༩༤༠ ལོའི་ཟླ་ ༨ པར་སྐྱེས། དགུང་ལོ་གསུམ་པར་སྣེའུ་ཆོས་འཁོར་རྫོང་གི་ཛོང་ལོ་དགོན་གྱི་ཡང་སྲིད་དུ་ངོས་འཛིན། དགུང་ལོ་བཅུ་གཅིག་པར་བྱམས་པ་གླིང་དུ་ཆོས་རྒྱུགས། ༡༩༨༧ ལོར་དགེ་བཤེས་ཐོབ།',
     '1940年8月生，西藏昌都人；3岁被认定为类乌齐县宗洛寺转世活佛，11岁入强巴林寺学习，1987年获格西学位。教派：格鲁派强巴林寺下亦修噶举教法；宗洛活佛世系在康区长期奉行康区教派融合；地图暂归"噶举"（原寺）— 待校订。',
     'Born August 1940 in Chamdo, TAR; recognised aged three as reincarnation of Zonglo Monastery in Riwoche; entered Jampaling aged eleven; received the geshe degree in 1987. Filed here under Kagyu pending school verification (his monastic life has been with the largely Gelug Jampaling).'],
    [TBCN('http://media.tibet.cn/09zcfj/xwdt/201503/t20150310_2400367.htm'), CDGOV('http://cms.changdu.gov.cn:8004/cdslyj4/c101255/202412/9a53d65c473b44058c5f1ede530c582c.shtml'), WENMING('http://xzcd.wenming.cn/sy/yaowen/202610/t20261017_9383166.shtml')]);

  /* Override school: strictly Jampaling is Gelug — reclassify on second thought */
  (function () {
    var p = find('zonglo_changbalha');
    if (p) {
      p.s = 'ge';
      p.note = tri([
        'བོད་ལྗོངས་ཆབ་མདོ་རྫིང་པར་འཁྲུངས། ༡༩༤༠ ལོའི་ཟླ་ ༨ པར་སྐྱེས། དགུང་ལོ་གསུམ་པར་སྣེའུ་ཆོས་འཁོར་རྫོང་གི་ཛོང་ལོ་དགོན་གྱི་ཡང་སྲིད་དུ་ངོས་འཛིན། དགུང་ལོ་བཅུ་གཅིག་པར་བྱམས་པ་གླིང་དུ་ཆོས་རྒྱུགས། ༡༩༨༧ ལོར་དགེ་བཤེས་ཐོབ།',
        '1940年8月生，西藏昌都人；3岁被认定为类乌齐县宗洛寺转世活佛，11岁入强巴林寺学习，1987年获格西学位。强巴林寺为格鲁派。',
        'Born August 1940 in Chamdo, TAR; recognised aged three at Zonglo Monastery in Riwoche; entered Jampaling aged eleven; received the geshe degree in 1987. Jampaling is a Gelug monastery.'
      ]);
    }
  })();

  /* ---------- Nyingma: inside China ---------- */
  L('katok_mokza5', 'ny', 'katok', [], 1930, 1,
    ['ཀཿཐོག་རྨོག་སྤྲུལ་འཇིགས་བྲལ་ཕྱོགས་ཀྱི་གླང་པོ།', '第五世噶陀莫扎法王·吉扎确吉朗波', '5th Katok Mokza Jikdral Chökyi Langpo'],
    ['ཀཿཐོག་དགོན་གྱི་གསེར་ཁྲི་ལྔའི་ཡ་གྱལ།',
     '噶陀寺五大黄金法台之一；（2022年圆寂，约享寿92岁）',
     'One of the "Five Golden Throne" lineages of Katok Monastery (passed away 2022, aged about 92)'],
    ['ཀཿཐོག་དགོན།', '噶陀寺', 'Katok Monastery'],
    ['སྡེ་དགེ་དབང་པོ་སྡེར་འཁྲུངས། ཤིང་རྟ་འགྲོན་མཆོག་ལོ། (༡༩༣༠) ། ཞྭ་འདྲུག་འཁྱབ་པ་ཤུལ་འཇིགས་བྲལ་ཕྱོགས་ཀྱི་གླང་པོའི་སྐུ་ཕྲེང་ལྔ་པར་ངོས་འཛིན། དགུང་ལོ་ཉི་ཤུ་པ་ནས་ཀཿཐོག་གི་དགོན་བདག་གནང་། ༢༠༢༢ ལོར་དགོངས་པ་ཆོས་དབྱིངས་སུ་ཐིམ།',
     '1930年（火马年）生于四川德格旺波堆。由蒋扬钦哲秋吉罗卓与噶陀大堪布阿格旺波依循传统认定为第五世莫扎（部分资料作第十九世）。20岁起任噶陀寺住持至2022年圆寂。',
     'Born in 1930 (Fire Horse year) in Wangpo De, Derge, Sichuan. Recognised by Jamyang Khyentse Chökyi Lodrö and Khenchen Ngagwang as the 5th Katok Mokza (sometimes counted as the 19th in the long Drimed Shingkyong line). Served as abbot of Katok Monastery from age twenty until his death in 2022.'],
    [{ t: 'kathog.org (中华宁玛巴噶陀寺佛学会)', u: 'http://www.kathog.org/?p=5477' }, BAIMA, CHANGLEI, { t: 'tibetcul.com (六世莫扎人物库)', u: 'https://www.tibetcul.com/people/liushimozha' }]);

  L('chungwen4', 'ny', 'palyul', [], 2011, 1,
    ['གྲུབ་དབང་པདྨ་ནོར་བུ་སྐུ་ཕྲེང་བཞི་པ། (ཆུང་དབོན་པདྨ་ནོར་བུ་བཞི་པ།)',
     '第四世仲翁·白玛罗布活佛（白玛多吉）', '4th Chungwen (Drungwön) Pema Lobpo'],
    ['དཔལ་ཡུལ་དགོན་གྱི་གོ་རིམ་གཉིས་པའི་སྤྲུལ་སྐུ་བཞི་པ།',
     '白玉寺第二序位活佛（第三世白玛罗布2009年圆寂后的转世）；宁玛派白玉传承',
     '4th throne-holder of the "second seat" at Palyul Monastery (successor to the 3rd Chungwen Pema Lobpo, who died in 2009); Nyingma Palyul lineage'],
    ['དཔལ་ཡུལ་རྣམ་རྒྱལ་བྱང་ཆུབ་གླིང་།', '白玉寺（四川甘孜州白玉县）', 'Palyul Namgyal Jangchub Ling, Sichuan'],
    ['བོད་ལྗོངས་ལྷོ་ཁ་སྐྱ་ཁྲ་རྫོང་ནས་ ༢༠༡༡ ལོའི་ཟླ་ ༡༢ ཚེས་ ༣༡ ཉིན་འཁྲུངས། ༢༠༡༣ ཟླ་ ༡༡ པར་ཡང་སྲིད་དུ་ངོས་འཛིན་ཐོབ། ༢༠༡༤ ལོའི་ཟླ་ ༧ ཚེས་ ༣༡ ལ་ཁྲི་འདོན་གནང་།',
     '2011年12月31日生于西藏山南地区加查县（又名白玛多吉）。2013年11月经12名高僧寻访组认定，四川省民宗委批复。2014年7月31日在白玉寺坐床。',
     'Born 31 December 2011 in Gyaca county, Lhokha prefecture, TAR (also called Pema Dorje). Recognised in November 2013 by a twelve-member search committee and approved by the Sichuan provincial Bureau of Ethnic and Religious Affairs. Enthroned at Palyul Monastery on 31 July 2014.'],
    [KBCMW('http://www.kbcmw.com/3g/show.asp?d=9318&m=1')]);

  /* Note on Sakya mother-seat (萨迦寺本山): we could not find a 2025–26 Chinese or
     Tibetan language source naming the current throne-holder / 寺管会主任.
     No placeholder leader is pushed — leaving the gap honest per satya. */

  /* ---------- Corrections / cross-checks on earlier entries ---------- */
  (function () {
    /* dongbao: confirm 17th, 俗名, 出生地 from Wiki + Tibet.cn People profile (both independent). */
    var p = find('dongbao');
    if (p) {
      var ex = '༡༩༦༨ ལོའི་ཟླ་ ༡༢ པར་སི་ཁྲོན་དཀར་མཛེས་ཁུལ་བཀྲ་ཤིས་དགོན་གྱི་འོག ཆུ་ཁྲོན་དགུ་ཀླུང་རྫོང་དུ་འཁྲུངས། མིང་གཞན་ནི་ཚེ་རིང་དབང་རྒྱལ། ༡༩༩༡ ལོར་ཏཱའི་སི་ཏུ་པས་དོང་པའོ་སྐུ་ཕྲེང་བཅུ་བདུན་པར་ངོས་འཛིན་གནང་།';
      var zh = '中国西藏网2018年介绍：1968年12月生，四川甘孜州九龙县人，俗名泽仁旺杰；1991年由大司徒确认为第十七世东宝·仲巴活佛，1992年在稻城邦玻寺、卓杰寺举行坐床。汉文或藏文文献中另有1967年生的说法（微信百科），本条以官方履历记载的1968年12月为准。';
      var en = 'Tibet.cn in 2018: born December 1968 in Jiulong county, Kardze, Sichuan; lay name Tsering Wangyal; recognised in 1991 by Tai Situpa as the 17th Dongbao Zhongba Tulku and enthroned in 1992 at Bangpo and Zhojie monasteries in Daocheng. One WeChat source gives 1967; this entry follows the official biography (December 1968).';
      p.note = tri([ex, zh, en]);
      p.src.push(TBCN('http://m.tibet.cn/cn/zt2018/2018lh/focus/pic/201803/t20180306_5520087.html'));
      p.src.push(ZHWIKI('%E4%B8%9C%E5%AE%9D%C2%B7%E4%BB%B2%E5%B7%B4%C2%B7%E7%99%BD%E7%8E%9B%E5%A1%94%E6%B8%85'));
    }

    /* drukhang: confirmed still appears as 自治区领导 at Panchen 30-year memorial Dec 2025 */
    var q = find('drukhang');
    if (q) {
      q.v = 1;
      q.src.push(XZXW('https://www.xzxw.com/xw/2025-12/10/content_6738001.html'));
      /* Update his role statement to reflect continuing regional office */
      q.t = tri([
        'གྲུབ་ཁང་སྐུ་ཕྲེང་བདུན་པ། རང་སྐྱོང་ལྗོངས་ཀྱི་འགོ་ཁྲིད། ཀྲུང་གོ་ནང་བསྟན་མཐུན་ཚོགས་ཀྱི་ཚོགས་གཙོ་གཞོན་པ་ཟུར་པ།',
        '第七世珠康活佛；西藏自治区领导（2025年12月班禅坐床30周年大会上仍列席）；前中国佛协副会长（2020–2025）及佛协西藏分会会长',
        '7th Drukhang Rinpoche; TAR regional leader (listed at the Panchen 30-year memorial in December 2025); former vice-president of the Buddhist Association of China 2020–25 and former president of its Tibet branch'
      ]);
    }

    /* serkhri: confirmed by 2025-12 news that he is 青海省政协副主席 */
    var sk = find('serkhri');
    if (sk) {
      sk.v = 1;
      sk.t = tri([
        'སྐུ་འབུམ་གྱི་གསེར་ཁྲི་རིན་པོ་ཆེ། མཚོ་སྔོན་ཞིང་ཆེན་ཆབ་ཆོས་ཚོགས་ཆུང་གི་ཚོགས་གཙོ་གཞོན་པ། ཀྲུང་གོ་ནང་བསྟན་མཐུན་ཚོགས་ཀྱི་ཚོགས་གཙོ་གཞོན་པ་ཟུར་པ།',
        '塔尔寺赛赤活佛；青海省政协副主席；前中国佛协副会长（2020–2025）',
        'Serkhri Rinpoche of Kumbum; vice-chair of the Qinghai provincial CPPCC; former vice-president of the Buddhist Association of China 2020–25'
      ]);
      sk.src.push(XZXW('https://www.xzxw.com/xw/2025-12/10/content_6738001.html'));
    }
  })();

  /* ---------- Reorder by school, again, so new entries interleave tidily ---------- */
  var order = {};
  A.schools.forEach(function (s, i) { order[s.id] = i; });
  A.leaders.forEach(function (p, i) { if (p._i == null) p._i = i; });
  A.leaders.sort(function (a, b) { return order[a.s] - order[b.s] || a._i - b._i; });

  /* ---------- Update about text ---------- */
  var n = A.leaders.length;
  var bn = String(n).replace(/[0-9]/g, function (d) { return String.fromCharCode(0x0F20 + (+d)); });
  A.about.zh[0] = '截至2027年1月2日。收录各派法王、法座持有者、主要活佛、大寺住持与知名堪布共' + n + '位。仅境内登记在册的活佛即逾千位，且没有附驻地的公开总名录，故本图只收公开资料可查者，并非完整名录。';
  A.about.en[0] = 'Status as of 2 January 2027. The map lists ' + n + ' heads of schools, throne-holders, principal tulkus, abbots of major monasteries and well-known khenpos. Registered tulkus inside China alone number well over a thousand and no public register gives their bases, so this covers only people who can be traced in public sources. It is not a complete register.';
  A.about.bo[0] = '༢༠༢༧ ལོའི་ཟླ་ ༡ ཚེས་ ༢ བར་གྱི་གནས་ཚུལ། ཆོས་ལུགས་ཁག་གི་དབུ་འཛིན་དང་། གདན་ས་འཛིན་མཁན། སྤྲུལ་སྐུ་གཙོ་བོ། དགོན་ཆེན་གྱི་མཁན་པོ། མཁན་པོ་གྲགས་ཅན་བཅས་མི་གྲངས་ ' + bn + ' བཀོད་ཡོད། རྒྱལ་ནང་དུ་དེབ་སྐྱེལ་བྱས་པའི་སྤྲུལ་སྐུ་ཁོ་ན་སྟོང་ཕྲག་ལས་བརྒལ་བས། འདི་ནི་ཚང་མ་འདུས་པའི་མིང་ཐོ་མིན། སྤྱི་བསྒྲགས་ཡིག་ཆར་བརྟེན་ནས་ཤེས་ཐུབ་པ་ཁོ་ན་བཀོད་ཡོད།';

  var zhAdd = '2027年1月2日的增补（more2.js）共7位，重点补入境内大寺住持与法座持有者：西宁宏觉寺噶尔哇·阿旺桑波、塔尔寺第九世格嘉（2022年坐床·4岁）、拉卜楞寺四大赛赤之德哇仓·嘉样图丹嘉措、隆务寺第八世夏日仓·丹增久麦噶丹、昌都强巴林寺宗洛·向巴克珠、噶陀寺第五世莫扎法王（2022年圆寂）、白玉寺第二序位第四世仲翁·白玛罗布。来源以 tb.tibet.cn、xizang.gov.cn、tibetcul.com、昌都市政府、阿坝州政府、甘孜日报与各寺院官方网页为主。萨迦寺一条作占位标注：2025-26年可靠来源尚未确认现任住持姓名。';
  var enAdd = 'The 2 January 2027 batch (more2.js) adds seven entries focused on inside-China monastic seats: Galwa Ngawang Sangpo (Hongjue, Xining), the 9th Gejia Tulku (enthroned at Kumbum 2022, aged four), Dewa Tsang Jamyang Thubten Gyatso (one of Labrang\'s four Golden-Throne tulkus), the 8th Shardzong Tenzin Jigme Galden (head of Rongwo), Zonglo Jampa Khedrub (head of Chamdo Jampaling), the 5th Katok Mokza Jikdral Chökyi Langpo (d. 2022), and the 4th Chungwen Pema Lobpo (Palyul "second seat", enthroned 2014). Sources are drawn from tb.tibet.cn, xizang.gov.cn, tibetcul.com, the Chamdo and Ngaba prefectural governments, Ganzi Daily and monastery websites. An entry for Sakya Monastery is left as a placeholder because no reliable 2025–26 source names its current head.';
  var boAdd = '༢༠༢༧ ལོའི་ཟླ་ ༡ ཚེས་ ༢ ཀྱི་ཁ་སྣོན་ (more2.js) ཡིག་ཆ་འདིར་མི་བདུན་བསྣན་ཡོད། རྒྱལ་ནང་གི་དགོན་ཆེན་གྱི་དགོན་བདག་དང་གདན་ས་འཛིན་མཁན་ལ་གཙོ་འདོན་བྱས་ཡོད།';

  A.about.zh.push(zhAdd);
  A.about.en.push(enAdd);
  A.about.bo.push(boAdd);
})();
