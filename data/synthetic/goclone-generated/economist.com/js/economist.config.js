// Initiate gtag and dataLayer
window.dataLayer = window.dataLayer || [];
window.gtag = function () {
  window.dataLayer.push(arguments);
};

// Mandatory - removing this breaks Google Analytics
window.gtag('js', new Date());

// Set default consent values
window.gtag('consent', 'default', {
  ad_storage: 'denied',
  analytics_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
});

window.consent = {
  enabled: true,
  states: {
    first: false,
    manager: false,
    provided: false,
    closed: false,
    complete: false,
  },
  record: function (state, track, categories) {
    if (window.consent.enabled === true) {
      if (track === true) {
        var data = {
          name: 'sourcepoint.consent',
          action: state,
        };

        if (categories) {
          data.categories = categories;
        }

        window.tedl = window.tedl || {};
        window.tedl.events = window.tedl.events || [];
        window.tedl.events.push(data);
      }
    }
  },
};

window._cmp_ = {
  config: {
    baseHref: 'https://consent.economist.com',
    propertyHref: 'https://www.economist.com',
    targetingParams: {
      isGroupSub:
        `; ${document.cookie}`.split('; isGroupSub=').length === 2
          ? `; ${document.cookie}`
              .split('; isGroupSub=')
              .pop()
              .split(';')
              .shift()
          : false,
      isApp:
        window.location.search.includes('app=core') ||
        window.location.search.includes('app=espresso'),
    },
    gdpr: {
      includeTcfApi: true,
      privacyManager: 876353,
    },
    isTCF: true,
    isGPP: true,
    ccpa: {
      privacyManager: 744617,
    },
    usnat: {
      privacyManager: 1039435,
    },
    accountId: 1747,
    permutive: {
      enabled: true,
    },
    autoload: true,
    joinHref: true,
    events: {
      onConsentReady: function (type, uuid, consent) {
        function setConsent(consentResult) {
          if (consentResult) {
            window.consent.states.provided = true;
            if (uuid !== null) {
              window.consent.states.complete = true;
            }
          }
        }
        if (type === 'ccpa') {
          if (consent !== '1---') {
            window.gtag('consent', 'update', {
              ad_storage: 'granted',
              analytics_storage: 'granted',
              ad_user_data: 'granted',
              ad_personalization: 'granted',
            });
          }

          window._cmp_.api.ccpa.hasConsent(function (consentResult) {
            setConsent(consentResult);
          });
        } else if (type === 'usnat') {
          if (consent) {
            window.gtag('consent', 'update', {
              ad_storage: 'granted',
              analytics_storage: 'granted',
              ad_user_data: 'granted',
              ad_personalization: 'granted',
            });
          }

          window._cmp_.api.usnat.hasConsent(function (consentResult) {
            setConsent(consentResult);
          });
        } else if (type === 'gdpr') {
          if (uuid !== null) {
            window.consent.states.provided = true;
            window.consent.states.complete = true;
          }
        }
        window.consent.record('ready', true);
      },
      onReady: function (type) {
        if (type === 'gdpr') {
          if (window.consent.states.provided === false) {
            if (
              window.consent.states.first === false &&
              window.consent.states.manager === false
            ) {
              window.consent.states.first = true;
              window.consent.states.manager = false;
              window.consent.record('visible.' + type, true);
            }
          } else {
            window.consent.states.first = false;
            window.consent.states.manager = true;
          }
        } else if (type === 'ccpa' || type === 'usnat') {
          if (
            window.consent.states.first === false &&
            window.consent.states.manager === false
          ) {
            window.consent.states.first = true;
            window.consent.states.manager = false;
            window.consent.record('visible.' + type, true);
          }
        }
      },
      onCancel: function (type) {
        window.consent.states.first =
          window.consent.states.provided === true ? false : true;
        window.consent.states.closed = true;
        window.consent.states.manager = false;
        if (type !== 'ccpa' && type !== 'usnat') {
          window.consent.states.complete = window.consent.states.provided;
        }
      },
      onAction: function (type, data) {
        setTimeout(function () {
          if (window.consent.states.closed !== true) {
            if (type === 'gdpr') {
              if (data) {
                if (
                  data.purposeConsent === 'none' &&
                  data.vendorConsent === 'none'
                ) {
                  window.consent.record('declined', true);
                } else {
                  window._cmp_.api.gdpr.getConsents(function (consents, _) {
                    window.consent.record(
                      'provided.categories',
                      true,
                      consents.consentedPurposes
                        .map(function (purpose) {
                          return purpose.name;
                        })
                        .join(',')
                    );
                  });
                }
              }
            }
            window.consent.states.first = false;
            window.consent.states.manager = false;
          }
          window.consent.states.closed = false;
        }, 500);
      },
      onSelect: function (type, choice) {
        switch (choice.type) {
          case 11: // The user has chosen the "Accept All" option in a consent message
            window.consent.states.first = false;
            window.consent.states.manager = false;
            window.consent.states.complete = true;
            window.consent.record('provided.' + type, true);
            break;
          case 12: // The user has chosen to view a privacy manager (consent preferences) UI.
            window.consent.states.first = false;
            window.consent.states.manager = true;
            window.consent.record('manager.consent', true);
            break;
          case 13: // The user has chosen the "Reject All" message from a consent message
            window.consent.states.first = false;
            window.consent.states.manager = false;
            window.consent.states.complete = true;
            window.consent.record('declined', true);
            break;
        }
      },
      onPrivacyManager: function (state) {
        if (state === 'open') {
          window.consent.states.first = false;
          window.consent.states.manager = true;
          window.consent.record('manager.footer', true);
        }
      },
    },
  },
};
