(function () {
  "use strict";

  window.NR = window.NR || {};
  const cookieName = 'nr_pn';

  if (!NR.cookie.get(`${cookieName}_visited`)) {
    NR.cookie.write(`${cookieName}_visited`, Math.round(Date.now() / 1000));
  }

  if (window.location.pathname === '/pricing') {
    NR.cookie.append(cookieName, 'vp');

    document.addEventListener("DOMContentLoaded", function(event) { 
      const buttons = document.querySelectorAll('.js-standard-pricing, .js-pro-pricing, .js-enterprise-pricing');

      const addToPricingAudience = (e) => {
        NR.personalization.removeAudience('sphr');
        NR.personalization.removeAudience('pphr');
        NR.personalization.removeAudience('ephr');

        const { classList } = e.currentTarget;

        if (classList.contains('js-standard-pricing')) {
          NR.cookie.append(cookieName, 'sphr');
        }
        else if (classList.contains('js-pro-pricing')) {
          NR.cookie.append(cookieName, 'pphr');
        }
        else if (classList.contains('js-enterprise-pricing')) {
          NR.cookie.append(cookieName, 'ephr');
        }
      }

      buttons.forEach((button) => {
        button.addEventListener('click', addToPricingAudience);
      });
    });
  }

  if (NR.cookie.get('login_idle_session_timeout')) {
    NR.cookie.append(cookieName, 'c');
  }

  const getAudienceArray = () => {
    const values = NR.cookie.get(cookieName);

    if (values) {
      return values.split(',');
    }

    return [];
  }

  window.NR.personalization = {
    getAudience: () => {
      const array = getAudienceArray();
      
      if (array.length) {
        return array;
      }

      return null;
    },

    storeAudience: (value) => {
      NR.cookie.append(cookieName, value);
    },

    removeAudience: (value) => {
      const array = getAudienceArray();
      const index = array.indexOf(value);

      if (index !== -1) {
        array.splice(index, 1);
        NR.cookie.write(cookieName, array);
      }
    },

    inAudience: (value) => getAudienceArray().includes(value),
  }
})(NR);
