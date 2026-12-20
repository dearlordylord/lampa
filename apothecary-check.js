(function(w){'use strict';
var endpoint="https://car-moreover-murray-cincinnati.trycloudflare.com/report-45de115885a43b1f638215e3",expires=1797748606997,marker='kp-apothecary-real-input-baseline-v13',open=XMLHttpRequest.prototype.open,header=XMLHttpRequest.prototype.setRequestHeader;
var selected=0,actualImdb=0,seasons=0,episodes=0,loaded=false,finished=false,started=false,errors=0,sourceSeen=false,lastReply=0,cardClicked=false,sourceClicked=false,fullMovie=null;
function home(){w.location.replace('https://dearlordylord.github.io/lampa/?v=13');}
if(Date.now()>expires||localStorage.getItem(marker)==='done'){home();return;}
function report(data,cb){var x=new XMLHttpRequest();open.call(x,'POST',endpoint,true);header.call(x,'Content-Type','application/json');x.timeout=8000;x.onload=x.onerror=x.ontimeout=function(){if(cb)cb();};x.send(JSON.stringify(data));}
function safe(m){var d={};['id','name','title','original_name','original_title','first_air_date','release_date','imdb_id','external_ids','alternative_titles','source'].forEach(function(k){if(m[k]!==undefined)d[k]=m[k];});return d;}
function emit(stage,shape,reason){report({event:'runtime',index:200,stage:stage,shape:shape||{},reason:reason||'',build:'normal-13-user-search-route'});}
function click(node){var event=document.createEvent('Event');event.initEvent('hover:enter',true,true);node.dispatchEvent(event);}
XMLHttpRequest.prototype.open=function(method,url){var u;try{u=new URL(String(url),w.location.href);}catch(e){}
 if(u&&u.origin==='https://api.service-kp.com'&&(u.pathname==='/v1/items/search'||/^\/v1\/items\/\d+$/.test(u.pathname))){var xhr=this;this.addEventListener('load',function(){var d;try{d=typeof xhr.response==='object'?xhr.response:JSON.parse(xhr.responseText);}catch(e){return;}if(!d)return;lastReply=Date.now();
  if(u.pathname==='/v1/items/search'){sourceSeen=true;report({event:'search',index:200,query:u.searchParams.get('q'),type:u.searchParams.get('type')||'',page:Number(u.searchParams.get('page')||1),status:xhr.status,items:(d.items||[]).map(function(c){return {id:c.id,title:c.title,year:c.year,type:c.type,imdb:c.imdb};}),pagination:d.pagination||{}});}
  else {var item=d.item||{};selected=Number(item.id)||0;actualImdb=Number(String(item.imdb||'').replace(/^tt/,''))||0;seasons=(item.seasons||[]).length;episodes=(item.seasons||[]).reduce(function(n,s){return n+(s.episodes||[]).length;},0);loaded=xhr.status===200;emit('item',{status:xhr.status,selected:selected,imdb:actualImdb,seasons:seasons,episodes:episodes});}
 });}
 return open.apply(this,arguments);
};
w.addEventListener('error',function(e){if(started&&!finished&&e.error){errors++;emit('error',{line:Number(e.lineno)||0},/^[A-Za-z]+Error$/.test(e.error.name)?e.error.name:'script-error');}});
function finish(reason){if(finished)return;finished=true;var cards=document.querySelectorAll('.online-prestige').length;
 report({event:'runtime',index:200,stage:'finished',reason:reason,shape:{selected:selected,expectedImdb:26743760,actualImdb:actualImdb,seasons:seasons,episodes:episodes,cards:cards,errors:errors,sourceSeen:sourceSeen,loaded:loaded,englishCard:!!(fullMovie&&/The Apothecary Diaries/i.test((fullMovie.name||'')+' '+(fullMovie.title||'')))}},function(){localStorage.setItem(marker,'done');home();});
}
var timer=setInterval(function(){if(finished){clearInterval(timer);return;}if(Date.now()>expires){finish('expired');return;}
 if(!started){var L=w.Lampa,plugins=L&&L.Manifest&&L.Manifest.plugins||[];if(!plugins.some(function(p){return p.component==='online_kp';})||!L.Activity.active())return;started=true;
  emit('ready',{},'tmdb-language-'+String(L.Storage.field('tmdb_lang')));
  L.Listener.follow('full',function(e){if(finished||sourceClicked||e.type!=='complite'||!e.data||!e.data.movie||Number(e.data.movie.id)!==220542)return;
   fullMovie=e.data.movie;report({event:'case',index:200,label:'actual-search-card',movie:safe(fullMovie),expected:95137});
   setTimeout(function(){var holder=e.body||(e.link&&e.link.activity&&e.link.activity.render());var button=w.$(holder).find('.view--kinopub-personal')[0];if(!button){finish('no-source-button');return;}sourceClicked=true;click(button);},300);
  });
  L.Search.open({input:'аптекаря'});setTimeout(function(){var src=w.document.querySelector('.main-search');if(!src)emit('search-not-visible');},500);
  setTimeout(function(){finish('timeout');},60000);
 }else if(!cardClicked){var nodes=document.querySelectorAll('.main-search .card');for(var i=0;i<nodes.length;i++){var data=nodes[i].card_data;if(data&&Number(data.id)===220542&&(data.original_name||data.first_air_date)){cardClicked=true;report({event:'runtime',index:200,stage:'catalog-click',movie:safe(data)});click(nodes[i]);break;}}}
 else if(sourceClicked&&loaded&&actualImdb===26743760&&document.querySelectorAll('.online-prestige').length>0)finish('rendered');
 else if(sourceClicked&&sourceSeen&&!loaded&&Date.now()-lastReply>4000)finish('no-matching-source-item');
},500);
emit('page-loaded');setTimeout(function(){if(!started)finish('plugin-not-loaded');},45000);
})(window);
