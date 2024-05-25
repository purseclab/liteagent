try {
	s.events="event4";
	var s_code=s.t();if(s_code)document.write(s_code);
	
	var wh,dw,dh,dt,db,idv,mdv,wdt,wdb,wdv,loc,dev,mh;
	var win=typeof window.innerHeight==='undefined';
	var ofs=typeof pageYOffset==='number';
	var std=document.compatMode==='CSS1Compat';
	var addListener=(function(){
		if(window.addEventListener){
			return function(type,fn){
				window.addEventListener(type,fn,false);
			};
		}else if(window.attachEvent){
			return function(type,fn){
				var f=function(){
					fn.call(window,window.event);
				};
				window.attachEvent('on'+type,f);
			};
		}else{
			return function(type,fn){
				window['on'+type]=fn;
			};
		}
	})();
	
	addListener('load',function(){
		wh=getWinHeight();
		dw=getWinWidth();
		if(dw<640){
			dev='sp';
			mh=237;
		}else{
			dev='pc';
			mh=41;
		}
		dh=getScrHeight()-mh;
		loc=location.href.replace(/^http:\/\/[^\/]+/,'').replace(/[#\?].*$/,'').replace(/\/$/,'/index.html');
		dt=getScrTop();
		db=wh+dt;
		idv=Math.round(wh/dh*20)*5;
		mdv=isNaN(idv)?0:idv;
		mdv=(mdv>100)?100:mdv;
		console.log('per-pv:'+loc+':'+dev+':'+mdv+'%');
	});
	
	addListener('scroll',function(){
		wdt=getScrTop();
		if(wdt<dt){
			dt=wdt;
		}
		wdb=wdt+wh;
		if(wdb>db){
			db=wdb;
		}
		wdv=Math.round((db-dt)/dh*20)*5;
		if(wdv>mdv&&mdv<100){
			mdv=(wdv>100)?100:wdv;
			console.log('per-pv:'+loc+':'+dev+':'+mdv+'%');
		}
	});
	
	addListener('resize',function(){
		wh=getWinHeight();
		dw=getWinWidth();
		wdt=getScrTop();
		wdb=wdt+wh;
		if(wdb>db){
			db=wdb;
		}
		if(dw<640){
			dev='sp';
			mh=237;
		}else{
			dev='pc';
			mh=41;
		}
		dh=getScrHeight()-mh;
		wdv=Math.round((db-dt)/dh*20)*5;
		if(wdv>mdv&&mdv<100){
			mdv=(wdv>100)?100:wdv;
			console.log('per-pv:'+loc+':'+dev+':'+mdv+'%');
		}
	});
	
	addListener('beforeunload',function(e){
		if(mdv>0){
			s.tl(true,'o','per-pv:'+loc+':'+dev+':'+('00'+mdv).slice(-3)+'%',null,'navigate');
			console.log('per-pv:'+loc+':'+dev+':'+mdv+'%');
		}
	});
	
	function getWinHeight(){
		if(win){
			if(std){
				return(document.documentElement.clientHeight);
			}else{
				return(document.body.clientHeight);
			}
		}else{
			return(window.innerHeight);
		}
	}
	
	function getWinWidth(){
		if(win){
			if(std){
				return(document.documentElement.clientWidth);
			}else{
				return(document.body.clientWidth);
			}
		}else{
			return(window.innerWidth);
		}
	}
	
	function getScrHeight(){
		return(Math.max.apply(null,[document.documentElement.clientHeight,document.body.clientHeight,
			document.documentElement.scrollHeight,document.body.scrollHeight]));
	}
	
	function getScrTop(){
		if(ofs){
			return(pageYOffset);
		}else if(std){
			return(document.documentElement.scrollTop);
		}else{
			return(document.body.scrollTop);
		}
	}
} 
catch(e) {
}
