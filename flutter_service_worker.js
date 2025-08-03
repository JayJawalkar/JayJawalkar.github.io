'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"assets/AssetManifest.bin": "d3ac7a2232e4bb2e5097348bc5c07553",
"assets/AssetManifest.bin.json": "9df4f07cdf10cdddf73bdfe70248cc07",
"assets/AssetManifest.json": "2a876efbfabf29106faee25531361b70",
"assets/assets/appstore_img/ai_syllables.jpg": "9a92deb170833630c785945ebdc84c6a",
"assets/assets/appstore_img/game_card.jpg": "c2b7b044dbf31d11944cabecd225cd26",
"assets/assets/appstore_img/game_detailed_result.jpg": "f26de167fb37d05ca935dd071a6797b8",
"assets/assets/appstore_img/game_list.jpg": "31517cebc5883a0db6be4899df435b42",
"assets/assets/appstore_img/game_result.jpg": "1a06953cf1347fbff40d045a89432ede",
"assets/assets/appstore_img/home.jpg": "7bbccbd7d008740d8f24d00ad47c0c46",
"assets/assets/appstore_img/pathway.jpg": "d35a226e79cc4aaddee6d89e0185247b",
"assets/assets/appstore_img/premium_benefits.jpg": "504489e235917984f5e452b09dce21e0",
"assets/assets/appstore_img/premium_plan.jpg": "818fb7f77f74a61a29a107a88feb647c",
"assets/assets/appstore_img/syllables.jpg": "9549b0e8dfa4ce2b3c6e90de50569bf5",
"assets/assets/appstore_img/testemonial.jpg": "276fe6cd11d049e1ba97994945b5db42",
"assets/assets/appstore_img/truediet/diet.jpg": "c07f430df6914709de725c1f4bd3cbeb",
"assets/assets/appstore_img/truediet/dietPlan.jpg": "0982d55f1732eb560eac2c9c9178883c",
"assets/assets/appstore_img/truediet/home.jpg": "b8ff1b65264cadc0e134c97c34436b20",
"assets/assets/appstore_img/truediet/premiumDiet.jpg": "a53151011682173635fe15f7ce96adc4",
"assets/assets/appstore_img/truediet/progress.jpg": "cc9e91afb320cd297735aa5cf7cb2758",
"assets/assets/appstore_img/truediet/water.jpg": "9d3eec4218e6584b30c8c1739c1abd35",
"assets/assets/appstore_img/truediet/waterProgress.jpg": "406ac01d8321d64cb93f0e215d1b67cc",
"assets/assets/appstore_img/truediet/waterRem.jpg": "a1606e88a25c3983c9d4079eee19b3e3",
"assets/assets/appstore_img/weak_syllables.jpg": "444e8f1be27ae540107bfbd7746f26fc",
"assets/assets/documents/Jay.png": "cbee571a34f8f4b92e5b137e1a59f730",
"assets/assets/documents/JaySubhashJawalkarResume.pdf": "12c869628f8e217a76d5d4758a867ea6",
"assets/assets/pngs/folder.png": "2f67e0b3e82f36c3499676baac21ec6e",
"assets/assets/pngs/iphone.png": "9c159710b32ec2f94643769abfb427f6",
"assets/assets/pngs/iphoneisland.png": "158ca5a4b73f7de70a7c3a1e87e62ead",
"assets/assets/pngs/iphone_frame.png": "f8a869ce4e97ca19f4b87bf3aeddf2e9",
"assets/assets/pngs/iphone_wall_1.png": "298ba08f16354904b618b636c4528b69",
"assets/assets/pngs/iphone_wall_2.png": "cad19d742b85aa83097ac36e2642b72e",
"assets/assets/pngs/therophonobot.png": "61f4910f61b4c162c9f9682a7b769852",
"assets/assets/pngs/TruedietLogo.png": "3272aa474c796d77ec790c32315c0487",
"assets/assets/svgs/AppStore.svg": "f23a5fbb1a02e918f78fdea34e767789",
"assets/assets/svgs/books.svg": "ea66e465e2e62076de914295ff539fe7",
"assets/assets/svgs/buisness.svg": "2ab941e1d525ec751cd3e5152ea3fcb3",
"assets/assets/svgs/calculator.svg": "b6dfc41b571d61065d136cffc580caf4",
"assets/assets/svgs/call.svg": "9234a73542073c340f0fe7d85ab008d7",
"assets/assets/svgs/camera.svg": "91e73f3e7e402fcee2d3eeaa5d38e958",
"assets/assets/svgs/cameraS.svg": "31b1e73f06b42e8cc6c7c018a6381dc3",
"assets/assets/svgs/email.svg": "076ed1df1b9fb782353287db46b0fe4b",
"assets/assets/svgs/empty.svg": "26f7174944a08f2955835df8bc5f031b",
"assets/assets/svgs/EmptyCart.svg": "72c3e953ee3b5efdf1f2bb05b5930a7b",
"assets/assets/svgs/facetime.svg": "24d6b58f858bc148dfd0c3da86966fe8",
"assets/assets/svgs/files.svg": "6b049e8413ea38214d8b474a2f7ddb38",
"assets/assets/svgs/github.svg": "9674614909b5d63147ad468fd59eb035",
"assets/assets/svgs/iphone16.svg": "db0e9f890b624ee9992410a081c8fdae",
"assets/assets/svgs/leetcode.svg": "602958e0674315e1cd989b3ac5f74567",
"assets/assets/svgs/low-battery.svg": "a96f17aeceef0040f967b57d12f148bf",
"assets/assets/svgs/Me.svg": "b197bd1a0682ca01ea3f60c4db12918c",
"assets/assets/svgs/message.svg": "88c6deeac0ea29bb22e8da03a308a895",
"assets/assets/svgs/my-shortcuts.svg": "f31386ab4cfcd08e94bf3713d306e954",
"assets/assets/svgs/network.svg": "558a937abc4eb95f2c052da132c2e742",
"assets/assets/svgs/notes.svg": "42b80f48fd298a2c4f0363b4db997978",
"assets/assets/svgs/reminders.svg": "b7704fa9d058d788f7b8d59cae316159",
"assets/assets/svgs/safari.svg": "82890c53d78c6720ce950e53d7e50095",
"assets/assets/svgs/settings.svg": "0beb2ac43b26a5829c27afeb87578e7f",
"assets/assets/svgs/skype.svg": "c5732cd99b590b979e8f0dc0ed96cef9",
"assets/assets/svgs/wallet.svg": "3ab2c870e17d1915d2be8493649d37ee",
"assets/assets/svgs/watch.svg": "ccc50ec31728553e66ae8f600d5c8e78",
"assets/assets/svgs/weather.svg": "00938080489f493986b3003755b8b438",
"assets/assets/svgs/wifi.svg": "b9aa091908b81cbcae5e44b4f08a7f66",
"assets/FontManifest.json": "dc3d03800ccca4601324923c0b1d6d57",
"assets/fonts/MaterialIcons-Regular.otf": "c20f76a8c16c8657937d479d59e53d0c",
"assets/NOTICES": "2b0cde4468701eadd4b74d5192d042d5",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "3d8e7255cbaf866f7cace0069078f2cd",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"canvaskit/canvaskit.js": "728b2d477d9b8c14593d4f9b82b484f3",
"canvaskit/canvaskit.js.symbols": "bdcd3835edf8586b6d6edfce8749fb77",
"canvaskit/canvaskit.wasm": "7a3f4ae7d65fc1de6a6e7ddd3224bc93",
"canvaskit/chromium/canvaskit.js": "8191e843020c832c9cf8852a4b909d4c",
"canvaskit/chromium/canvaskit.js.symbols": "b61b5f4673c9698029fa0a746a9ad581",
"canvaskit/chromium/canvaskit.wasm": "f504de372e31c8031018a9ec0a9ef5f0",
"canvaskit/skwasm.js": "ea559890a088fe28b4ddf70e17e60052",
"canvaskit/skwasm.js.symbols": "e72c79950c8a8483d826a7f0560573a1",
"canvaskit/skwasm.wasm": "39dd80367a4e71582d234948adc521c0",
"favicon.png": "5dcef449791fa27946b3d35ad8803796",
"flutter.js": "83d881c1dbb6d6bcd6b42e274605b69c",
"flutter_bootstrap.js": "f09346d0b9e1d738dce5740e1a3a8cef",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"index.html": "9c0b3a19cefcc4ed560ad201fdaa2b80",
"/": "9c0b3a19cefcc4ed560ad201fdaa2b80",
"main.dart.js": "693fde6ed47b8fb0c3501ce78b28a11f",
"manifest.json": "b03fa0541a9a18634a9a2c220d03c6b7",
"version.json": "d3bf95cc5022911c0c0f3cb1a8ab98c8"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
