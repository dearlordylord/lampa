(function(w){'use strict';
var endpoint="https://packard-ordinance-wichita-exercises.trycloudflare.com/report-45de115885a43b1f638215e3",expires=1797747709270,key="4ef0d7355d9ffb5151e987764708ce96",marker='kp-apothecary-20261220-one',open=XMLHttpRequest.prototype.open,header=XMLHttpRequest.prototype.setRequestHeader;
var selected=0,actualImdb=0,seasons=0,episodes=0,loaded=false,finished=false,started=false,errors=0,sourceSeen=false;
function home(){w.location.replace('https://dearlordylord.github.io/lampa/?v=13');}
if(Date.now()>expires||localStorage.getItem(marker)==='done'){home();return;}
function report(data,cb){var x=new XMLHttpRequest();open.call(x,'POST',endpoint,true);header.call(x,'Content-Type','application/json');x.timeout=8000;x.onload=function(){if(cb)cb();};x.onerror=x.ontimeout=function(){if(cb)cb();};x.send(JSON.stringify(data));}
function emit(stage,shape,reason){report({event:'runtime',index:100,stage:stage,shape:shape||{},reason:reason||'',build:'normal-13-apothecary'});}
XMLHttpRequest.prototype.open=function(method,url){
 var u;try{u=new URL(String(url),w.location.href);}catch(e){}
 if(u&&u.origin==='https://api.service-kp.com'&&(u.pathname==='/v1/items/search'||/^\/v1\/items\/\d+$/.test(u.pathname))){
  var xhr=this;this.addEventListener('load',function(){var d;try{d=typeof xhr.response==='object'?xhr.response:JSON.parse(xhr.responseText);}catch(e){return;}
   if(u.pathname==='/v1/items/search'){
    sourceSeen=true;var items=(d.items||[]).map(function(c){return {id:c.id,title:c.title,year:c.year,type:c.type,imdb:c.imdb};});
    report({event:'search',index:100,query:u.searchParams.get('q'),type:u.searchParams.get('type')||'',page:Number(u.searchParams.get('page')||1),status:xhr.status,items:items,pagination:d.pagination||{}});
   }else{var item=d.item||{};selected=Number(item.id)||0;actualImdb=Number(String(item.imdb||'').replace(/^tt/,''))||0;seasons=(item.seasons||[]).length;episodes=(item.seasons||[]).reduce(function(n,s){return n+(s.episodes||[]).length;},0);loaded=xhr.status===200;
    emit('item',{status:xhr.status,selected:selected,imdb:actualImdb,seasons:seasons,episodes:episodes});
   }
  });
 }
 return open.apply(this,arguments);
};
w.addEventListener('error',function(e){if(started&&!finished&&e.error){errors++;emit('error',{line:Number(e.lineno)||0},/^[A-Za-z]+Error$/.test(e.error.name)?e.error.name:'script-error');}});
function finish(reason){if(finished)return;finished=true;var cards=document.querySelectorAll('.online-prestige').length;
 report({event:'runtime',index:100,stage:'finished',reason:reason,shape:{selected:selected,expectedImdb:26743760,actualImdb:actualImdb,seasons:seasons,episodes:episodes,cards:cards,errors:errors,sourceSeen:sourceSeen,loaded:loaded}},function(){localStorage.setItem(marker,'done');home();});
}
var timer=setInterval(function(){if(finished){clearInterval(timer);return;}if(Date.now()>expires){finish('expired');return;}
 if(!started){var L=w.Lampa,plugins=L&&L.Manifest&&L.Manifest.plugins||[];var plugin=plugins.filter(function(p){return p.component==='online_kp';})[0];if(!plugin||!L.Activity.active())return;
  started=true;emit('ready');var x=new XMLHttpRequest();open.call(x,'GET','https://api.themoviedb.org/3/tv/220542?language=ru-RU&append_to_response=external_ids,alternative_titles&api_key='+key,true);x.timeout=12000;x.onload=function(){if(x.status!==200){finish('metadata-error');return;}var movie;try{movie=JSON.parse(x.responseText);}catch(e){finish('metadata-json');return;}
   var safe={};['id','name','original_name','first_air_date','external_ids','alternative_titles'].forEach(function(k){if(movie[k]!==undefined)safe[k]=movie[k];});report({event:'case',index:100,label:'apothecary',movie:safe,expected:0});
   try{plugin.onContextLauch(movie);}catch(e){errors++;finish('launch-error');}
  };x.onerror=x.ontimeout=function(){finish('metadata-network');};x.send();setTimeout(function(){finish('timeout');},30000);
 }else if(loaded&&document.querySelectorAll('.online-prestige').length>0){finish('rendered');}
},500);
emit('page-loaded');setTimeout(function(){if(!started)finish('plugin-not-loaded');},45000);
})(window);
