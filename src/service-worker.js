/* eslint-disable */

const STALE_WHILE_REVALIDATE = "staleWhileRevalidate";
const NETWORK_FALL_BACK_TO_CACHE = "networkFallBackToCache";
const CACHE_FIRST_FALL_BACK_TO_NETWORK = "cacheFirstFallBackToNetwork";

importScripts(
  "https://storage.googleapis.com/workbox-cdn/releases/4.3.1/workbox-sw.js"
);
importScripts("https://cdn.jsdelivr.net/npm/idb-keyval@6/dist/umd.js");
importScripts(
  "https://cdnjs.cloudflare.com/ajax/libs/crypto-js/3.1.2/rollups/md5.js"
);

workbox.setConfig({ debug: false });

workbox.core.setCacheNameDetails({
  prefix: "genesis-vue"
});

const allowedOrigin = [
  "https://genesis.lionparcel.com",
  "https://dev-genesis.lionparcel.com",
  "https://stg-genesis.lionparcel.com",
  "https://akun.lionparcel.com",
  "https://dev-akun.lionparcel.com",
  "https://stg-akun.lionparcel.com"
];

self.addEventListener("message", event => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

self.__precacheManifest = [].concat(self.__precacheManifest || []);
workbox.precaching.precacheAndRoute(self.__precacheManifest, {});

const store = new idbKeyval.createStore("API-Cache", "Responses");

function clearAllCache() {
  idbKeyval.clear(store);
}
async function serializeResponse(response) {
  let serializedHeaders = {};
  for (var entry of response.headers.entries()) {
    serializedHeaders[entry[0]] = entry[1];
  }
  let serialized = {
    headers: serializedHeaders,
    status: response.status,
    statusText: response.statusText
  };
  serialized.body = await response.json();
  return serialized;
}
async function getCache(request) {
  let data;
  try {
    let id = CryptoJS.MD5(request.url).toString();
    data = await idbKeyval.get(id, store);
    if (!data) return null;

    // Check cache max age.
    let maxAge = data.url.includes("https://api.genesis.lionparcel.com")
      ? 3600
      : 600;
    if (Date.now() - data.timestamp > maxAge * 1000) {
      return null;
    }
    return new Response(JSON.stringify(data.response.body), data.response);
  } catch (err) {
    console.log(err);
    return null;
  }
}
async function setCache(request, response) {
  let id = CryptoJS.MD5(request.url).toString();

  const entry = {
    url: request.url,
    response: await serializeResponse(response),
    timestamp: Date.now()
  };
  idbKeyval.set(id, entry, store);
}
async function fetchApi(event) {
  return fetch(event.request.clone())
    .then(response => {
      setCache(event.request.clone(), response.clone());
      return response;
    })
    .catch(err => {
      return null;
    });
}
async function cacheFirstFallBackToNetwork(event) {
  let cachedResponse = await getCache(event.request.clone());
  if (cachedResponse) {
    return Promise.resolve(cachedResponse);
  }
  return this.fetchApi(event);
}
async function staleWhileRevalidate(event) {
  let cachedResponse = await getCache(event.request.clone());
  const fetchPromise = fetch(event.request.clone())
    .then(response => {
      setCache(event.request.clone(), response.clone());
      return response;
    })
    .catch(err => {
      console.log(err);
    });
  return cachedResponse ? Promise.resolve(cachedResponse) : fetchPromise;
}
async function networkFallingBackToCache(event) {
  let fetchPromise = await this.fetchApi(event);
  if (fetchPromise) {
    return fetchPromise;
  }
  let cachedResponse = await getCache(event.request.clone());
  if (cachedResponse) {
    return Promise.resolve(cachedResponse);
  }
}

const CONFIG_CACHE_ENDPOINT = [
  {
    url: "/hydra/v1/corporate-dashboard/delivery/route?cache=true",
    cache: STALE_WHILE_REVALIDATE
  },
  {
    url: "/hydra/v1/corporate-dashboard/delivery/total?cache=true",
    cache: STALE_WHILE_REVALIDATE
  },
  {
    url: "hydra/v1/read-stt-paid?cache=true",
    cache: STALE_WHILE_REVALIDATE
  },
  {
    url: "hydra/v1/corporate-dashboard/delivery/total/status?cache=true",
    cache: STALE_WHILE_REVALIDATE
  },
  {
    url: "hydra/v1/dashboard-delivery?cache=true",
    cache: STALE_WHILE_REVALIDATE
  },
  {
    url: "hydra/v1/corporate-dashboard/claim/total?cache=true",
    cache: STALE_WHILE_REVALIDATE
  },
  {
    url: "hydra/v1/corporate-dashboard/claim/reasons?cache=true",
    cache: STALE_WHILE_REVALIDATE
  },
  {
    url: "/horde/v1/customer?cache=true",
    cache: CACHE_FIRST_FALL_BACK_TO_NETWORK
  },
  {
    url: "hydra/v2/dashboard/pos/cut_off?cache=true",
    cache: STALE_WHILE_REVALIDATE
  },
  {
    url: "/horde/v1/tariff?cache=true",
    cache: CACHE_FIRST_FALL_BACK_TO_NETWORK
  },
  {
    url: "horde/v2/estimate/sla/detail?cache=true",
    cache: CACHE_FIRST_FALL_BACK_TO_NETWORK
  },
  {
    url: "horde/v1/notification/unread/me?cache=true",
    cache: STALE_WHILE_REVALIDATE
  },
  {
    url: "gober/v1/payment_method?cache=true",
    cache: CACHE_FIRST_FALL_BACK_TO_NETWORK
  },
  {
    url: "hydra/v2/dashboard?cache=true",
    cache: STALE_WHILE_REVALIDATE
  },
  {
    url: "/hydra/v1/pos-dashboard/delivery/total/status?cache=true",
    cache: STALE_WHILE_REVALIDATE
  },
  {
    url: "horde/v2/route/leg?cache=true",
    cache: CACHE_FIRST_FALL_BACK_TO_NETWORK
  },
  {
    url: "/horde/v1/notification/me?cache=true",
    cache: STALE_WHILE_REVALIDATE
  },
  {
    url: "hydra/v1/corporate-dashboard/performance/summary?cache=true",
    cache: STALE_WHILE_REVALIDATE
  },
  {
    url: "hydra/v1/corporate-dashboard/performance/detail?cache=true",
    cache: STALE_WHILE_REVALIDATE
  },
  {
    url: "hydra/v1/corporate-dashboard/performance/route?cache=true",
    cache: STALE_WHILE_REVALIDATE
  },
  {
    url: "hydra/v1/corporate-dashboard/cod/ratio?cache=true",
    cache: STALE_WHILE_REVALIDATE
  },
  {
    url: "hydra/v1/stt/payment?cache=true",
    cache: STALE_WHILE_REVALIDATE
  },
  {
    url: "gober/v1/transaction?cache=true",
    cache: NETWORK_FALL_BACK_TO_CACHE
  },
  {
    url: "hydra/v1/corporate-dashboard/delivery/product",
    cache: STALE_WHILE_REVALIDATE
  },
  {
    url: "/horde/v1/account/profile?cache=true",
    cache: STALE_WHILE_REVALIDATE
  },
  {
    url: "hydra/v1/corporate-dashboard/delivery/amount/status?cache=true",
    cache: STALE_WHILE_REVALIDATE
  },
  {
    url: "horde/v3/district?cache=true",
    cache: CACHE_FIRST_FALL_BACK_TO_NETWORK
  },
  {
    url: "horde/v1/predefine_holiday?cache=true",
    cache: CACHE_FIRST_FALL_BACK_TO_NETWORK
  },
  {
    url: "hydra/v1/corporate-dashboard/cod/status?cache=true",
    cache: STALE_WHILE_REVALIDATE
  },
  {
    url: "gober/v1/wallet/detail?cache=true",
    cache: NETWORK_FALL_BACK_TO_CACHE
  },
  {
    url: "hydra/v1/stt/tracking?cache=true",
    cache: NETWORK_FALL_BACK_TO_CACHE
  },
  {
    url: "hydra/v1/stt/manifest/checklist?cache=true",
    cache: STALE_WHILE_REVALIDATE
  },
];

function getConfigCacheEndpoint(url) {
  if (!url) return undefined;
  return CONFIG_CACHE_ENDPOINT.find(api => url.includes(api.url));
}

function checkEndpointServices(url) {
  return (
    url.includes("horde") || url.includes("hydra") || url.includes("gober")
  );
}

self.addEventListener("fetch", async event => {
  if (event.request.url.includes("/horde/v1/auth/logout")) {
    clearAllCache();
  }
  if (
    event.request.method === "GET" &&
    checkEndpointServices(event.request.url)
  ) {
    const apiCacheConfig = getConfigCacheEndpoint(event.request.url);
    if (apiCacheConfig) {
      switch (apiCacheConfig.cache) {
        case STALE_WHILE_REVALIDATE:
          event.respondWith(staleWhileRevalidate(event));
          break;
        case NETWORK_FALL_BACK_TO_CACHE:
          event.respondWith(networkFallingBackToCache(event));
          break;
        case CACHE_FIRST_FALL_BACK_TO_NETWORK:
          event.respondWith(cacheFirstFallBackToNetwork(event));
          break;
        default:
          event.respondWith(networkFallingBackToCache(event));
      }
    }
  }
});
