# Bet Casino TZ

Tovuti ya Kiswahili ya utabiri wa mechi za mpira, matokeo ya tips zilizopita, makala za betting na casino, na kikokotoo cha mkeka. Ni tovuti ya affiliate ya PMBet (promo code **A21**).

Ni tovuti ya HTML tupu (static): haihitaji server wala database. Unaweza kuiweka kwenye hosting yoyote, ikiwemo GitHub Pages, Netlify au Hostinger.

## Mpangilio wa faili

```
index.html          Ukurasa wa mwanzo: hero, utabiri, kikokotoo, matokeo, PMBet, app, makala, FAQ
makala.html         Orodha ya makala zote, yenye utafutaji
makala/*.html       Kila makala ina ukurasa wake
assets/site.js      Link ya kujiunga, promo code, link ya app na mitandao ya kijamii
assets/articles.js  Orodha ya makala (kichwa, muhtasari, tarehe, picha)
assets/site.css     Mitindo ya pamoja ya kurasa za makala
images/             Picha za makala (16:9)
```

## Kazi za kila siku

### Kuweka utabiri wa leo
Fungua `index.html` na utafute `const TIPS = [`. Kila mechi ni mstari mmoja:

```js
{date:'2026-12-12',time:'18:00',league:'Premier League',home:'Fulham',away:'Brentford',tip:'Over 1.5',odds:1.26,conf:79,result:''},
```

- `result:''` maana yake mechi bado haijachezwa, kwa hiyo inaonekana kwenye **Utabiri**.
- `conf` ni asilimia ya uhakika (inaweza kuhesabiwa kama 100 ÷ odds).
- `kali:true` inaiweka mechi kwenye "🔥 Kali za Leo". Usipoweka, tovuti inachagua mechi 2 zenye odds kubwa zaidi.

### Kuweka matokeo
Mechi ikishachezwa, badilisha `result:''` kuwa `score:'2-1',result:'win'` au `score:'0-0',result:'loss'`. Mechi itahamia kwenye **Matokeo** yenyewe, na takwimu zitajihesabu zenyewe.

### Kuongeza makala mpya
1. Nakili faili moja ndani ya `makala/`, mfano `makala/jackpot.html`, kisha badilisha kichwa, maandishi na `data-article="jackpot"`.
2. Weka picha ya 16:9 ndani ya `images/`, mfano `images/jackpot.jpg`.
3. Ongeza mstari wake kwenye `assets/articles.js`. Makala zinapangwa kwa tarehe, kwa hiyo mpya zaidi inakaa juu.

### Kubadilisha link au promo code
Kila kitu kiko juu ya `assets/site.js`: `JOIN` (link ya kujiunga), `CODE` (promo code), `APP` (link ya app ya Android) na `SOCIAL` (WhatsApp, Telegram, Instagram, Facebook).

## Uwajibikaji
Michezo ya kubahatisha ni kwa watu wenye miaka 18+ pekee. Tovuti hii ina viungo vya affiliate vya PMBet, na si tovuti rasmi ya PMBet.
