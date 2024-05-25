function load() {
    var headline_config = {"tests":[{"object_id":"9729065","headlines":[{"id":0,"text":"Ver\u00E4nderung durch KI: Wohl drei Millionen Jobs in Deutschland betroffen","ratio":37},{"id":1,"text":"KI: Studie prognostiziert drastische Jobver\u00E4nderungen in Deutschland","ratio":63}]}],"headlines":[{"object_id":"9728977","text":"Nvidia erreicht Gewinn der Google-Mutter Alphabet"},{"object_id":"9726508","text":"ChatGPT-4o ist jetzt kostenlos f\u00FCr alle"},{"object_id":"9728333","text":"Adobe Express f\u00FCr Unternehmen: Einfaches Design mit Firefly"},{"object_id":"9727008","text":"MS Teams: Microsoft will k\u00FCnftig wissen, wer wo und wann arbeitet"},{"object_id":"9726765","text":"Versto\u00DF gegen Geldw\u00E4schevorschriften: N\u00E4chstes Millionenbu\u00DFgeld f\u00FCr N26"},{"object_id":"9726619","text":"Bitkom: Menschen sind \u00FCberfordert von zu vielen Nachrichten"}]};
    var domain = "heise.de";
    var stats_endpoint = "https://hl.upscore.com/";
    var titleSelector = "[data-upscore-title]";
    var positionNodes = Array.prototype.slice.call(document.querySelectorAll('[data-upscore-object-id]'), 0);
    var positions = positionNodes.map(function (node) {
        return {
            object_id: node.dataset.upscoreObjectId,
            element: node
        };
    });

    var positions_observer = new IntersectionObserver(on_element_visible, { threshold: 0.8 });
    function on_element_visible(entries, observer) {
        entries.forEach(function(entry){
            if (entry.intersectionRatio < 0.8) return;
            var position = entry.target;
            observer.unobserve(position);
            var data = getHeadlineData(position);
            //console.log("SEEN HEADLINE", data);
            sendRequest("Statistics/View", data);
        });
    }

    function getHeadlineData(element) {
        var object_id = element.dataset.upscoreObjectId;
        var headline = Number(element.dataset.upscoreHeadlineId);
        return { object_id, headline, domain: domain };
    }

    function element_clicked(event) {
        var element = event.target;
        while (element) {
            if (element.dataset.upscoreObjectId) break;
            element = element.parentElement;
        }
        var data = getHeadlineData(element);
        //console.log("Clicked HEADLINE: ", data);
        sendRequest("Statistics/Click", data);
    }


    for (var i = 0; i < headline_config.tests.length; i++) {
        var test = headline_config.tests[i];
        var position = positions.find(function (p) { return p.object_id == test.object_id });
        if (!position) {
            //console.log("Headline test article not found: ", test);
            continue;
        }
        //  position.element.style.border = "2px solid red"; // FOR TEST
        positions_observer.observe(position.element);
        position.element.addEventListener('click', element_clicked);
        var random = Math.floor(Math.random() * 100);
        var ratioFloor = 0;
        var ratioCeiling = 0;
        for (var j = 0; j < test.headlines.length; j++) {
            var headline_change = test.headlines[j];
            ratioCeiling = ratioFloor + headline_change.ratio;
            if (random >= ratioFloor && random < ratioCeiling) {
                // set headline
                position.element.dataset.upscoreHeadlineId = headline_change.id;
                //console.log("Set headline: ", headline_change);
                if (headline_change.id != 0) { // leave original headline as is
                    var titleElement = position.element.querySelector(titleSelector);
                    if (titleElement) {
                        titleElement.innerText = headline_change.text;
                    }
                }
                break;
            }
            ratioFloor = ratioCeiling;
        }
    }

    // replace titles 
    for (var i = 0; i < headline_config.headlines.length; i++) {
        var new_headline_data = headline_config.headlines[i];
        var position = positions.find(function (p) { return p.object_id == new_headline_data.object_id });
        if (!position) {
            //console.log("Headline test article not found: ", new_headline_data);
            continue;
        }
        //  position.element.style.border = "2px solid blue"; // FOR TEST
        var titleElement = position.element.querySelector(titleSelector);
        if(titleElement){
            titleElement.innerText = new_headline_data.text;
        }
    }

    function sendRequest(path, data) {
        navigator.sendBeacon(stats_endpoint + path, JSON.stringify(data));
    }
}
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', load);
} else {  
    load();
}