document.addEventListener("DOMContentLoaded", function() {

setTimeout(() => {
		   //jdem zagruzki ya.karty
	//console.log(metkilist);

	var countrys = document.querySelectorAll("#country");
	//sozdaem massiv vseh stran
	//console.log(countrys);

var tabs = document.querySelectorAll(".tab-pane");

var tablist = document.querySelector("#list");

var tabmap = document.querySelector("#map");

var navtablist = document.querySelector("#second");

var navtabmap = document.querySelector("#first");

countrys.forEach(item => {
//perebiraem massiv stran
item.addEventListener('click', function() {
//sozdaem sobytie po kliku
setTimeout(() => {
//zaderjka

tablist.classList.remove("active");
tabmap.classList.add("active");

navtablist.classList.remove("active");
navtabmap.classList.add("active");

var metkilist = document.querySelectorAll("tochka");
//sozdaem massiv vseh metok
	let metkilistids = [];
	//sozdaem massiv id metok
	metkilist.forEach( function ( item ) {
	 metkilistids.push( item.id );
	});
	//poluchaem id metok v strane
	//console.log(metkilistids);

	var countrisids = item.getAttribute('data-id');
	//poluchaem koordinaty strany
	//console.log(countrisids);

for (var i = 0; i < metkilist.length; i++) {
	metkilist[i].classList.remove("metki_show");
metkilist[i].classList.add("metki_hide");
	//skryvaem vse metki
	//console.log(metkilist[i]);

	intersect = function(metkilistids, countrisids) {
	 return metkilistids.filter(function(n) {
	   return countrisids.indexOf(n) !== -1;
	 });
	 };
	//sozdaem sravnenie metok po id
var newmetkishowid = intersect(metkilistids, countrisids);
	//sozdaem massiv id vseh metok v strane
};

var i, j, d, res = [];
for (i=0; i<newmetkishowid.length; i++) {
  d = newmetkishowid[i];
  for (j=0; j<metkilist.length; j++) {
	  if (metkilist[j] && metkilist[j].classList && metkilist[j].id === d) {
       res.push(metkilist[j]);
		  //j = metkilist.length; // don't waste energy searching any more, since we found it
		  //console.log(res);
    }
  }
	//console.log(res);
}
//sravnivaem 2 massiva po id i sozdaem massiv metok v strane

for (var a = 0; a < res.length; a++) {
	res[a].classList.remove("metki_hide");
	res[a].classList.add("metki_show");
	//console.log(res[a]);
};
//pokazyvaem vse metki v strane
}, 1100);

if( window.innerWidth < 768 ) {
	window.GLOBAL_arMapObjects['MAP_v33'].setZoom(3);
}

});
});
}, 2000);

setTimeout(() => {
if( window.innerWidth < 768 ) {
    window.GLOBAL_arMapObjects['MAP_v33'].setZoom(3);
window.GLOBAL_arMapObjects['MAP_v33'].setCenter([40.755863, 37.617700]);
} 
}, 1500);

});