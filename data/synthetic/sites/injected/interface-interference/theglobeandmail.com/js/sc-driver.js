if (typeof giapp == 'undefined') {
  giapp = {};
}
giapp.driver = {
  init: function () {
    giapp.driver.target = document.querySelector('.gi-driver');
    giapp.driver.type = giapp.driver.target.getAttribute('data-type');
    giapp.driver.setDriver();
    giapp.driver.setTracking();
  },
  setDriver: function() {
    let markup = '';
    if (giapp.driver.type === 'homepage') {
      markup = `
      <div class="gi-driver__content">
        <div class="gi-driver__logo">
          <a href="https://www.secretcanada.com/">
            <img src="https://www.theglobeandmail.com/files/interactive/secret-canada/images/SC-horizontal.png" alt="Secret Canada logo" loading="lazy" decoding="async">
            <img src="https://www.theglobeandmail.com/files/interactive/secret-canada/images/SC-primary.png" alt="Secret Canada logo" loading="lazy" decoding="async">
          </a>
        </div>
        <div class="gi-driver__search">
          <h2 class="gi-driver__heading"><a href="https://www.secretcanada.com/">It’s your right to know</a></h2>
          <div class="gi-driver__subheading">Accessing information in Canada has been too difficult for too long. <a href="https://www.secretcanada.com/">Explore Secret Canada</a>, a database of FOI requests and a resource for learning how to submit your own</div>
          <div class="gi-driver__input-container">
            <img alt="Search icon" loading="lazy" decoding="async" src="https://www.theglobeandmail.com/files/interactive/secret-canada/images/search.png">
            <form action="">
              <input class="gi-driver__input" placeholder="Search more than 300,000 FOI summaries" type="search">
            </form>
          </div>
          <div class="gi-driver__related">
          <ul>
            <li><a href="https://www.secretcanada.com/foi-guides-and-resources">Visit our comprehensive guide to FOI</a></li>
            <li><a href="https://www.secretcanada.com/institutions-we-track">Browse public institutions</a></li>
          </ul>
        </div>
        </div>
      </div>
      `;
    } else {
      markup = `
      <div class="gi-driver__content">
        <div class="gi-driver__search">
          <div class="gi-driver__logo">
            <a href="https://www.secretcanada.com/">
              <img src="https://www.theglobeandmail.com/files/interactive/secret-canada/images/SC-horizontal-reverse.png" alt="Secret Canada logo" loading="lazy" decoding="async">
            </a>
          </div>
          <h2 class="gi-driver__heading"><a href="https://www.secretcanada.com/">It’s your right to know</a></h2>
          <div class="gi-driver__subheading">Accessing information in Canada has been too difficult for too long. <a href="https://www.secretcanada.com/">Explore Secret Canada</a>, a database of FOI requests and a resource for learning how to submit your own</div>
          <div class="gi-driver__input-container">
            <img alt="Search icon" loading="lazy" decoding="async" src="https://www.theglobeandmail.com/files/interactive/secret-canada/images/search.png">
            <form action="">
              <input class="gi-driver__input" placeholder="Search more than 300,000 FOI summaries" type="search">
            </form>
          </div>
          <div class="gi-driver__related">
            <ul>
              <li><a href="https://www.secretcanada.com/foi-guides-and-resources">Visit our comprehensive guide to FOI</a></li>
              <li><a href="https://www.secretcanada.com/institutions-we-track">Browse public institutions</a></li>
            </ul>
          </div>
        </div>
        <div class="gi-driver__art">
          <img src="https://www.theglobeandmail.com/files/interactive/secret-canada/images/homepage_illustration.png" alt="Illustration of a city, with trees, and stacked papers that look like tall buildings" loading="lazy" decoding="async">
        </div>
      </div>
      `;
    }
    giapp.driver.target.innerHTML = markup;
    const input = document.querySelector('.gi-driver__input');
    const baseURL = new URL('https://www.secretcanada.com/search-foi-requests');
    baseURL.searchParams.append('utm_source', 'sc_driver');
    baseURL.searchParams.append('utm_medium', `${giapp.driver.getUTMMedium()}`);
    baseURL.searchParams.append('utm_campaign', 'secretcanada');
    input.addEventListener("keypress", function(e) {
      if (e.key === "Enter") {
        e.preventDefault();
        baseURL.searchParams.delete('q');
        baseURL.searchParams.append('q', e.target.value);
        location.href = baseURL.href;
      }
    });
  },
  getUTMMedium: function() {
    let medium = '';
    if (giapp.driver.type === 'article') {
      medium = 'ap_driver';
    } else if (giapp.driver.type === 'homepage') {
      medium = 'hp_driver';
    } else if (giapp.driver.type === 'topic') {
      medium = 'tp_driver';
    } else {
      medium = 'driver';
    }
    return medium;
  },
  setTracking: function () {
    const links = giapp.driver.target.querySelectorAll('a');
    links.forEach(el => {
      const baseURL = new URL(el.getAttribute('href'));
      baseURL.searchParams.append('utm_source', 'sc_driver');
      baseURL.searchParams.append('utm_medium', `${giapp.driver.getUTMMedium()}`);
      baseURL.searchParams.append('utm_campaign', 'secretcanada');
      el.href = baseURL.href;
    });
  }
}
giapp.driver.init();