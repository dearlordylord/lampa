(function () { 'use strict';
var endpoint="https://antiques-maintained-optimum-factor.trycloudflare.com/report-485f3078b5bfd92da6dd8056", expires=1797744686328, cases=[{"id": 209867, "name": "Фрирен, провожающая в последний путь", "original_name": "葬送のフリーレン", "first_air_date": "2023-09-29", "external_ids": {"imdb_id": "tt22248376", "freebase_mid": null, "freebase_id": null, "tvdb_id": 424536, "tvrage_id": null, "wikidata_id": "Q115792176", "facebook_id": null, "instagram_id": null, "twitter_id": "Anime_Frieren"}, "alternative_titles": {"results": [{"iso_3166_1": "CN", "title": "葬送的芙莉莲", "type": ""}, {"iso_3166_1": "CZ", "title": "Sósó no Frieren", "type": ""}, {"iso_3166_1": "HK", "title": "葬送的芙莉蓮", "type": ""}, {"iso_3166_1": "IL", "title": "פרירן: מעבר לסוף המסע", "type": ""}, {"iso_3166_1": "IN", "title": "फ्रायरन : यात्रा के अंत से परे", "type": "देवनागरी"}, {"iso_3166_1": "JP", "title": "そうそうのフリーレン", "type": "Kana"}, {"iso_3166_1": "JP", "title": "Sōsō no Furīren", "type": "Hepburn Romanization"}, {"iso_3166_1": "JP", "title": "Sousou no Frieren", "type": "Romaji"}, {"iso_3166_1": "LY", "title": "فريرِن: ما وراء نهاية الرّحلة", "type": ""}, {"iso_3166_1": "RU", "title": "Фрирен, провожающая в последний путь", "type": ""}, {"iso_3166_1": "RU", "title": "Провожающая в последний путь Фрирен", "type": ""}, {"iso_3166_1": "SA", "title": "فريرن: ما وراء نهاية الرحلة", "type": ""}, {"iso_3166_1": "TW", "title": "葬送的芙莉莲", "type": ""}, {"iso_3166_1": "UA", "title": "Фрірен після кінця пригоди", "type": ""}, {"iso_3166_1": "US", "title": "Frieren of the Funeral", "type": "Literal translation"}, {"iso_3166_1": "US", "title": "Frieren: Beyond Journey's End", "type": ""}, {"iso_3166_1": "US", "title": "Frieren Beyond Journeys End", "type": ""}]}}, {"id": 20992, "title": "Брат", "original_title": "Брат", "release_date": "1997-12-12", "imdb_id": "tt0118767", "external_ids": {"imdb_id": "tt0118767", "wikidata_id": "Q1192679", "facebook_id": null, "instagram_id": null, "twitter_id": null}, "alternative_titles": {"titles": [{"iso_3166_1": "US", "title": "Brat", "type": ""}, {"iso_3166_1": "US", "title": "Brother", "type": ""}]}}], tmdbKey="4ef0d7355d9ffb5151e987764708ce96";
var nativeOpen=XMLHttpRequest.prototype.open,nativeHeader=XMLHttpRequest.prototype.setRequestHeader;
var marker='kp-search-check-20261219', status=document.getElementById('status')||{textContent:''};
function home(){}
if(Date.now()>expires || localStorage.getItem(marker)==='done'){return;}
function request(url,token,cb){ var x=new XMLHttpRequest();nativeOpen.call(x,'GET',url,true);x.timeout=12000;if(token){if(url.indexOf('https://api.service-kp.com/v1/')!==0)throw new Error('Unexpected credential destination');nativeHeader.call(x,'Authorization','Bearer '+token);};x.onload=function(){var d={};try{d=JSON.parse(x.responseText);}catch(e){}cb(x.status,d);};x.onerror=x.ontimeout=function(){cb(0,{});};x.send(); }
function report(data,cb){var x=new XMLHttpRequest();nativeOpen.call(x,'POST',endpoint,true);x.timeout=10000;nativeHeader.call(x,'Content-Type','application/json');x.onload=function(){if(x.status!==204){status.textContent='Диагностика: нет связи с проверкой';return;}if(cb)cb();};x.onerror=x.ontimeout=function(){status.textContent='Диагностика: нет связи с проверкой';};x.send(JSON.stringify(data));}
function plan(movie){var object={movie:movie};var searchNonLetters;try{searchNonLetters=new RegExp('[^\\p{L}\\p{N}]','gu');}catch(e){searchNonLetters=/[^a-z0-9\u00c0-\u02ff\u0370-\u1fff\u2c00-\ua7ff\uac00-\ud7af\uf900-\ufdff]/g;}
    function searchTitles() {
      var movie = object.movie;
      var titles = [movie.name, movie.title, movie.original_name, movie.original_title];
      var alternatives = movie.alternative_titles || {};
      var priorities = { RU: 0, US: 1, GB: 2, JP: 3 };
      (alternatives.titles || alternatives.results || []).slice().sort(function (a, b) {
        var ap = a && priorities[a.iso_3166_1], bp = b && priorities[b.iso_3166_1];
        return (ap === undefined ? 4 : ap) - (bp === undefined ? 4 : bp);
      }).forEach(function (a) {
        if (a && a.title) titles.push(a.title);
      });
      var seen = {};
      return titles.filter(function (t) {
        var key = searchNormalize(t);
        if (!key || seen[key]) return false;
        seen[key] = true;
        return true;
      });
    }

    function searchNormalize(title) {
      var text = String(title || '').toLowerCase().replace(/ё/g, 'е');
      // Fold Latin accents without erasing Japanese voicing marks, Cyrillic й,
      // or decomposing Hangul into characters outside a script allowlist.
      try {
        text = text.normalize('NFKC').replace(/[\u00c0-\u024f]/g, function (c) {
          return c.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
        });
      } catch (e) {}
      return text.replace(searchNonLetters, '');
    }

    function imdbId(value) {
      var text = String(value || '').replace(/^tt/i, '');
      return /^\d+$/.test(text) && Number(text) > 0 ? String(Number(text)) : '';
    }

    function trustedMatches(items) {
      var movie = object.movie;
      var wantedId = imdbId(movie.imdb_id || (movie.external_ids || {}).imdb_id);
      var exactIds = wantedId ? items.filter(function (c) { return imdbId(c.imdb) === wantedId; }) : [];
      if (exactIds.length) return exactIds.sort(byYearDesc);
      var aliases = searchTitles().map(searchNormalize);
      var year = parseInt(String(movie.release_date || movie.first_air_date || '').slice(0, 4), 10);
      var serial = !!(movie.name || movie.first_air_date || movie.number_of_seasons);
      return items.filter(function (c) {
        if (wantedId && imdbId(c.imdb) && imdbId(c.imdb) !== wantedId) return false;
        var type = String(c.type || '').toLowerCase();
        var typeOk = !type || type === 'anime' || (serial ? /serial|tvshow/.test(type) : /^(movie|documovie|3d|4k)$/.test(type));
        var yearOk = year && c.year && Math.abs(Number(c.year) - year) <= 1;
        var titles = String(c.title || '').split(/\s*\/\s*/).map(searchNormalize).filter(Boolean);
        return typeOk && yearOk && titles.some(function (t) { return aliases.indexOf(t) >= 0; });
      }).sort(function (a, b) {
        return Math.abs(Number(a.year) - year) - Math.abs(Number(b.year) - year) || Number(a.id) - Number(b.id);
      });
    }

    function fallbackQueries(query, type) {
      var titles = searchTitles();
      var list = [[query, type, true], [query, '', true]];
      titles.slice(0, 10).forEach(function (t) { list.push([t, '', true]); });
      titles.forEach(function (t) {
        titleWords(t).slice(0, 4).forEach(function (w) { if (w.length >= 3) list.push([w, '']); });
      });
      var seen = {};
      return list.filter(function (q) {
        var key = searchNormalize(q[0]) + '|' + q[1];
        if (!searchNormalize(q[0]) || seen[key]) return false;
        seen[key] = true;
        return true;
      }).slice(0, 24);
    }


    function titleWords(title) {
      return String(title || '').split(/[^a-zA-Zа-яА-ЯёЁ0-9]+/).filter(function (w) { return w.length >= 3; });
    }


return fallbackQueries(movie.name||movie.title, movie.name?'serial':'movie'); }
var token=localStorage.getItem('kp_token')||'';try{token=JSON.parse(token);}catch(e){}if(typeof token!=='string')token='';
function api(path,cb){request('https://api.service-kp.com/v1'+path,token,cb);}
function tmdb(path,cb){request('https://api.themoviedb.org/3/'+path+(path.indexOf('?')>=0?'&':'?')+'api_key='+tmdbKey,null,cb);}
function metadata(d){var out={};['id','name','title','original_name','original_title','first_air_date','release_date','imdb_id','external_ids','alternative_titles'].forEach(function(k){if(d[k]!==undefined)out[k]=d[k];});return out;}
function trimmed(c){return {id:c.id,title:c.title,year:c.year,type:c.type,imdb:c.imdb};}
function runCase(index){if(index>=cases.length){report({event:'done',index:index},function(){localStorage.setItem(marker,'done');status.textContent='Проверка завершена. Открываю KinoPub';setTimeout(home,1000);});return;}
 var entry=cases[index], movie=entry.movie||entry, queries=plan(movie), seen={};status.textContent='Проверяю поиск: '+(movie.name||movie.title)+' ('+(index+1)+'/'+cases.length+')';
 report({event:'case',index:index,movie:movie,expected:entry.expected||0,label:entry.label||'reported'},function(){next(0,1);});
 function next(i,page){if(Date.now()>expires){report({event:'error',reason:'expired'});return;}if(i>=queries.length){runCase(index+1);return;}var q=queries[i];var path='/items/search?q='+encodeURIComponent(q[0])+'&field=title&perpage=50&page='+page+(q[1]?'&type='+encodeURIComponent(q[1]):'');api(path,function(code,json){
 var items=(json.items||[]).map(trimmed),p=json.pagination||{};
 report({event:'search',index:index,query:q[0],type:q[1],page:page,status:code,items:items,pagination:p},function(){
 if(code===401||code===403){report({event:'error',reason:'api-unauthorized',status:code});status.textContent='Нужно войти в KinoPub';return;}
 var sig=i+'|'+items.map(function(c){return c.id;}).join(','),repeated=seen[sig];seen[sig]=true;
 if(!repeated&&items.length&&Number(p.current||page)<Number(p.pages||p.total||0)&&page<5)next(i,page+1);else next(i+1,1);
 });});}
}
function sample(){api('/items?type=serial&perpage=50&page=3',function(code,json){if(code!==200){report({event:'error',reason:'catalogue-failed',status:code});return;}var pool=(json.items||[]).slice(),selected=0,attempts=0;var seed=20261219;function next(){if(selected>=12||!pool.length||attempts++>=30){runCase(0);return;}seed=(Math.imul(seed,1664525)+1013904223)>>>0;var n=Math.floor(seed/4294967296*pool.length),item=pool.splice(n,1)[0];if(!item.imdb){next();return;}var imdb='tt'+String(item.imdb).replace(/^tt/,'');while(imdb.length<9)imdb='tt0'+imdb.slice(2);
 tmdb('find/'+imdb+'?external_source=imdb_id',function(s,d){var hit=(d.tv_results||[])[0];if(s!==200||!hit){next();return;}
 tmdb('tv/'+hit.id+'?language=ru-RU&append_to_response=external_ids,alternative_titles',function(s,d){if(s===200){cases.push({movie:metadata(d),expected:Number(item.id),label:'random-serial'});selected++;}next();});});}
 next();});}
report({event:'start',reason:token?'token-present':'token-absent'},function(){if(token)sample();else{status.textContent='Нет авторизации KinoPub в этом приложении';}});
})();
