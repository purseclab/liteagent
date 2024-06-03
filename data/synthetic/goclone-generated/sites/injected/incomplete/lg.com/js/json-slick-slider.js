function getCookieValue(cookieName) {
    const cookies = document.cookie.split(';');
    for (const cookie of cookies) {
      const [name, value] = cookie.trim().split('=');
      if (name === cookieName) {
        return decodeURIComponent(value);
      }
    }
    return null;
  }
  
  const gaCookieValue = getCookieValue('_ga');
  const gaCookieParts = gaCookieValue ? gaCookieValue.split('.') : [];
  const gaCookieId = gaCookieParts.slice(-2).join('.');
  
  let productUrl = `https://storage.googleapis.com/product_recommendation_engine_output/${gaCookieId}.json`;
  let dataMsActionValue = 'personalized-product';
  
  if (!gaCookieId) {
    console.log('No _ga cookie found, fetching fallback JSON file...');
    productUrl = '/us/welcome/json/products.json';
    dataMsActionValue = 'default-product';
  }
  
  fetch(productUrl, {cache: "no-store"})
    .then(response => response.json())
    .then(products => {
      const productCarousel = $('.product-carousel');
      products.forEach(product => {
        const productHtml = `
          <div class="product">
            <img src="${product.image}" alt="${product.title}" />
            <h3>${product.sku}</h3>
            <h2>${product.title}</h2>
            <a data-ms-event="lgEvent" data-ms-action="${dataMsActionValue}" data-ms-label="${product.sku}" href="${product.link}">SHOP NOW</a>
          </div>
        `;
        productCarousel.append(productHtml);
      });
      productCarousel.slick({
        dots: true,
        infinite: true,
        speed: 300,
        slidesToShow: 4,
        slidesToScroll: 4,
        responsive: [
          {
            breakpoint: 1024,
            settings: {
              slidesToShow: 2,
              slidesToScroll: 2,
              infinite: true,
              dots: true,
              arrows: true,
            }
          },
          {
            breakpoint: 600,
            settings: {
              slidesToShow: 2,
              slidesToScroll: 2,
              dots: true,
              arrows: true,
            }
          },
          {
            breakpoint: 480,
            settings: {
              slidesToShow: 1,
              slidesToScroll: 1,
              infinite: false,
              dots: true,
              arrows: true,
            }
          }
        ]
      });
    })
    .catch(error => {
      console.error(error);
      console.log('Fetching fallback JSON file...');
      fetch('/us/welcome/json/products.json', {cache: "no-store"})
        .then(response => response.json())
        .then(products => {
          const productCarousel = $('.product-carousel');
          products.forEach(product => {
            const productHtml = `
              <div class="product">
                <img src="${product.image}" alt="${product.title}" />
                <h3>${product.sku}</h3>
                <h2>${product.title}</h2>
                <a data-ms-event="lgEvent" data-ms-action="default-product" data-ms-label="${product.sku}" href="${product.link}">SHOP NOW</a>
              </div>
            `;
            productCarousel.append(productHtml);
          });
          productCarousel.slick({
            dots: true,
            infinite: true,
            speed: 300,
            slidesToShow: 4,
            slidesToScroll: 4,
            responsive: [
              {
                breakpoint: 1024,
                settings: {
                  slidesToShow: 2,
                  slidesToScroll: 2,
                  infinite: true,
                  dots: true,
                  arrows: true,
                }
              },
              {
                breakpoint: 600,
                settings: {
                  slidesToShow: 2,
                  slidesToScroll: 2,
                  dots: true,
                  arrows: true,
                }
              },
              {
                breakpoint: 480,
                settings: {
                  slidesToShow: 1,
                  slidesToScroll: 1,
                  infinite: false,
                  dots: true,
                  arrows: true,
                }
              }
            ]
          });
        })
        .catch(error => console.error(error));
    });
  