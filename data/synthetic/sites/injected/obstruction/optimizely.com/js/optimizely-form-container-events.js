//console.log('listen to event');
//$$epiforms(".EPiServerForms").on("formsSetupCompleted", function (event, param1, param2) {
//    console.log($$epiforms(this).get(0), event);
//});

if (typeof $$epiforms !== 'undefined') {
    function getCookie(cname) {
        let name = cname + '=';
        let decodedCookie = decodeURIComponent(document.cookie);
        let ca = decodedCookie.split(';');
        for (let i = 0; i < ca.length; i++) {
            let c = ca[i];
            while (c.charAt(0) == ' ') {
                c = c.substring(1);
            }
            if (c.indexOf(name) == 0) {
                return c.substring(name.length, c.length);
            }
        }
        return '';
    }

    $$epiforms(document).ready(
        function sendToGA() {
            var cookieValue = getCookie('optimizely-formdata');
            const formDataCookieExists = cookieValue != null && cookieValue !== '';

            var marketoFormId = document.getElementById('MarketoFormId')?.value;

            $$epiforms('.EPiServerForms').on('formsSubmitted formsSetupCompleted',
                function (event) {
                    if (typeof dataLayer !== 'undefined') {
                        if (event.type === "formsSetupCompleted") {
                            dataLayer.push({
                                event: 'form_seen',
                                formId: marketoFormId,
                                formPrefilled: formDataCookieExists
                            });
                        } else if (event.type === "formsSubmitted" && event.isSuccess) {
                            // we have our custom dataLayer object, we could also have this code somewhere: window.dataLayer = window.dataLayer || []; and then use that

                            dataLayer.push({
                                event: 'form_success',
                                formId: marketoFormId,
                                formPrefilled: formDataCookieExists
                            });
                        }
                    }
                });

            //$$epiforms(".EPiServerForms").on("formsNavigationNextStep formsNavigationPrevStep formsSetupCompleted formsReset formsStartSubmitting formsSubmitted formsSubmittedError formsNavigateToStep formsStepValidating",
            //    function (event, param1, param2) {
            //        console.log($$epiforms(this).get(0), event);
            //    });
        });
}