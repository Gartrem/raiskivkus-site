(() => {
  const originalFetch = window.fetch.bind(window);
  const productsFile = "data/products.json";
  const cacheVersion = "20261212-3";
  window.__RAISKI_MENU_PATCH_VERSION__ = cacheVersion;

  const addedProducts = [
    {
      id: 130,
      slug: "pitstsa-sladkij-ostrov-40-sm",
      title: "Пицца Сладкий остров 40 см",
      price: 1100,
      category: "Пицца",
      description: "Состав: Белый фирменный соус, ананасы, ветчина, курица, сыр моцарелла, соус сладкий чили, кунжут.",
      images: ["/product-images/product-10.jpg"]
    },
    {
      id: 131,
      slug: "pitstsa-detskaya-40-sm",
      title: "Пицца Детская 40 см",
      price: 1050,
      category: "Пицца",
      description: "Состав: сливочный сырный соус, томаты, сосиски, сыр чизбургер, картофель фри, сыр моцарелла.",
      images: ["/product-images/product-13.jpg"]
    },
    {
      id: 132,
      slug: "pitstsa-alya-tsezar-40-sm",
      title: "Пицца Аля-Цезарь 40 см",
      price: 1100,
      category: "Пицца",
      description: "Состав: соус цезарь, сыр моцарелла, сыр пармезан, томаты, сухарики, пекинская капуста, курица.",
      images: ["/product-images/product-30.jpg"]
    },
    {
      id: 133,
      slug: "pitstsa-riv-era-40-sm",
      title: "Пицца Ривьера 40 см",
      price: 1100,
      category: "Пицца",
      description: "Состав: фирменный сливочный соус, ветчина, сервелат, томаты, маслины, орегано, сыр моцарелла.",
      images: ["/product-images/product-33.jpg"]
    },
    {
      id: 134,
      slug: "pitstsa-karbonara-40-sm",
      title: "Пицца Карбонара 40 см",
      price: 1100,
      category: "Пицца",
      description: "Состав: ветчина, бекон, яйцо, томаты, сыр моцарелла, итальянские травы, сырный соус.",
      images: ["/product-images/product-37.jpg"]
    },
    {
      id: 135,
      slug: "pitstsa-zhyul-en-40-sm",
      title: "Пицца Жульен 40 см",
      price: 1100,
      category: "Пицца",
      description: "Состав: соус ранч, цыплёнок, карбонад, лук фри, сыр моцарелла, соус васаби, шампиньоны, итальянские травы.",
      images: ["/product-images/product-38.jpg"]
    },
    {
      id: 136,
      slug: "pitstsa-tsyplenok-teriyaki-32-sm",
      title: "Пицца Цыпленок Терияки 32 см",
      price: 650,
      category: "Пицца",
      description: "Состав: томатный соус, соус терияки, сыр моцарелла, цыплёнок, ананас, кунжут.",
      images: ["/product-images/product-117.jpg"]
    }
  ];

  const finalPrices = {
    "roll-akaruj": 350,
    "chicken-roll-zapechyonnyj": 350,
    "roll-zapechyonnyj-s-kuritsej": 350,
    "roll-drakon": 360,
    "roll-bebi-s-kuritsej": 350,
    "roll-bonito": 350,
    "roll-kaliforniya": 330,
    "roll-vulkan": 360,
    "roll-chuka-s-kuritsej": 320,
    "set-mechta": 1300,
    "set-assorti": 1350,
    "set-klassika": 1300,
    "set-rajskoe-naslazhdenie": 1300,
    "set-miks": 1700,
    "roll-lava-s-krevetkoj": 350,
    "roll-lava-s-lososem": 360,
    "roll-imperator": 360,
    "roll-zapechennyj-s-kalmarom": 370,
    "roll-lava-tempura-s-kuritsej": 350,
    "roll-lava-tempura-s-krevetkoj": 370,
    "roll-grin-kaliforniya": 360,
    "roll-fila-lyuks": 600,
    "roll-tempura-krab": 350,
    "roll-kislo-sladkaya-krevetka": 380,
    "roll-teriyaki-tsezar": 340,
    "roll-lava-s-kalmarom": 350,
    "pitstsa-kosmicheskaya-32-sm": 700,
    "pitstsa-kosmicheskaya-40-sm": 1200,
    "pitstsa-salyami-32-sm": 650,
    "pitstsa-salyami-40-sm": 1100,
    "pitstsa-nyu-jork-32-sm": 700,
    "pitstsa-nyu-jork-40-sm": 1200,
    "pitstsa-sytnaya-32-sm": 650,
    "pitstsa-sytnaya-40-sm": 1100
  };

  const removedSlugs = new Set([
    "shaurma-klassicheskaya",
    "lapsha-wok-tsyplenok-teriyaki"
  ]);

  const applyMenuChanges = (source) => {
    const products = source
      .filter((product) => !removedSlugs.has(product.slug))
      .map((product) => {
        const next = { ...product };

        if (next.category === "Роллы") {
          next.price = Number(next.price) + 20;
        }

        if (next.category === "Пицца" && /32\s*см/i.test(next.title)) {
          next.price = 650;
        }

        if (
          next.slug === "pitstsa-pepperoni-32-sm" ||
          next.slug === "pitstsa-chetyre-syra-32-sm"
        ) {
          next.price = 620;
        }

        if (next.slug === "pitstsa-s-krevetkami-32-sm") {
          next.price = 700;
        }

        // These are explicit final prices and must override the generic +20 rule above.
        if (next.slug === "roll-ikura") {
          next.price = 360;
        }

        if (next.slug === "roll-drakon") {
          next.price = 340;
        }

        if (next.slug === "dopolnitel-nye-dobavki") {
          next.price = 40;
        }

        // Final prices from the owner's list of 2026-12-11; they override every rule above.
        if (Object.prototype.hasOwnProperty.call(finalPrices, next.slug)) {
          next.price = finalPrices[next.slug];
        }

        return next;
      });

    const existingSlugs = new Set(products.map((product) => product.slug));
    for (const product of addedProducts) {
      if (!existingSlugs.has(product.slug)) {
        products.push(product);
      }
    }

    return products;
  };

  window.fetch = async (...args) => {
    const input = args[0];
    const url = typeof input === "string" ? input : input?.url || String(input);

    if (!url.includes(productsFile)) {
      return originalFetch(...args);
    }

    const requestArgs = [...args];
    if (typeof input === "string") {
      requestArgs[0] = `${input}${input.includes("?") ? "&" : "?"}v=${cacheVersion}`;
    } else if (input instanceof Request) {
      const requestUrl = `${input.url}${input.url.includes("?") ? "&" : "?"}v=${cacheVersion}`;
      requestArgs[0] = new Request(requestUrl, input);
    }
    requestArgs[1] = { ...(args[1] || {}), cache: "no-store" };

    const response = await originalFetch(...requestArgs);

    try {
      const source = await response.clone().json();
      if (!Array.isArray(source)) return response;

      const products = applyMenuChanges(source);
      const headers = new Headers(response.headers);
      headers.delete("content-length");
      headers.delete("content-encoding");
      headers.set("content-type", "application/json; charset=utf-8");
      headers.set("cache-control", "no-store, no-cache, must-revalidate");

      return new Response(JSON.stringify(products), {
        status: response.status,
        statusText: response.statusText,
        headers
      });
    } catch (error) {
      console.error("Не удалось применить обновление меню", error);
      return response;
    }
  };
})();
