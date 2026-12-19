(function installWorker(assets) {
  const scope = self.registration.scope
  const name = 'milo-learning:' + scope
  // Reuse unchanged resources. Retain the old cache until installation succeeds.
  const revisions = new Map(assets.map(([path, version]) => {
    const url = new URL(path, scope).href
    return [url, url + '?milo-rev=' + version]
  }))

  async function precache() {
    const cache = await caches.open(name)
    const pending = revisions.entries()
    async function download() {
      for (const [url, key] of pending) {
        if (await cache.match(key)) continue
        const response = await fetch(url, { cache: 'reload' })
        const isHTML = response.headers.get('Content-Type')?.includes('text/html')
        if (!response.ok || (isHTML && !url.endsWith('.html'))) {
          throw new Error('Failed to cache ' + url)
        }
        await cache.put(key, response)
      }
    }
    await Promise.all(Array.from({ length: 6 }, download))
    await self.skipWaiting()
  }

  async function activate() {
    const cache = await caches.open(name)
    const needed = new Set(revisions.values())
    for (const request of await cache.keys()) {
      if (!needed.has(request.url)) await cache.delete(request)
    }
    await self.clients.claim()
  }

  // Safari probes an MP3 with bytes=0-1 before asking for the rest of the clip.
  // Cache the whole file once and serve slices without mutating the cached entry.
  async function audioResponse(request, cached) {
    const data = await cached.blob()
    const size = data.size
    const headers = new Headers(cached.headers)
    headers.delete('Content-Encoding')
    headers.delete('Content-Range')
    headers.set('Content-Type', 'audio/mpeg')
    headers.set('Accept-Ranges', 'bytes')
    headers.set('Content-Length', size)
    const range = request.headers.get('Range')
    const validator = request.headers.get('If-Range')
    const matches = !validator || (!validator.startsWith('W/') &&
      (validator === headers.get('ETag') || validator === headers.get('Last-Modified')))
    // A different validator, unsupported range unit or multipart request
    // can always receive a full representation.
    if (!range || !matches || !/^bytes=/i.test(range) || range.includes(',')) {
      return new Response(data, { headers })
    }
    const parts = /^bytes=(\d*)-(\d*)$/i.exec(range)
    if (parts && (parts[1] || parts[2])) {
      const start = parts[1] ? Number(parts[1]) : Math.max(0, size - Number(parts[2]))
      const end = parts[1] && parts[2] ? Math.min(Number(parts[2]), size - 1) : size - 1
      if (start <= end) {
        headers.set('Content-Range', `bytes ${start}-${end}/${size}`)
        headers.set('Content-Length', end - start + 1)
        return new Response(data.slice(start, end + 1, 'audio/mpeg'), { headers, status: 206 })
      }
    }
    headers.set('Content-Range', 'bytes */' + size)
    headers.set('Content-Length', 0)
    return new Response(null, { headers, status: 416 })
  }

  async function serve(request, key, path) {
    // Revalidate the app shell on a new visit without reloading a running lesson.
    if (request.mode === 'navigate') {
      try {
        const response = await fetch(request, { cache: 'no-cache' })
        if (response.ok) return response
      } catch { /* Offline. */ }
    }
    const cache = await caches.open(name)
    const cached = await cache.match(key)
    if (!cached) return fetch(request)
    return path.endsWith('.mp3') ? audioResponse(request, cached) : cached
  }

  self.addEventListener('install', event => event.waitUntil(precache()))
  self.addEventListener('activate', event => event.waitUntil(activate()))
  self.addEventListener('fetch', event => {
    const { request } = event
    if (request.method !== 'GET') return
    const url = new URL(request.url)
    url.search = ''
    url.hash = ''
    const key = revisions.get(url.href === scope ? scope + 'index.html' : url.href)
    if (!key) return
    event.respondWith(serve(request, key, url.pathname))
  })
})([["art/apple.webp","a05f1055af4e50a7645ffa8c"],["art/ball.webp","cdbe71e3aeb86230e8a7506e"],["art/banana.webp","8b580b4f284154578687e629"],["art/bird.webp","04e597b3c250e7ba2236f4fc"],["art/blue.webp","eed3c607b4b2466aaad20078"],["art/book.webp","6d5fefb02ad7685ac970df03"],["art/bread.webp","1ab9d6ddcf158df2748867e7"],["art/bubbles.webp","d37dc6210af3ec7e9d2f14a1"],["art/car.webp","f0e1b6406676ed571a79bbce"],["art/cat.webp","8afd5ea99f0a2e62ad8d1ccf"],["art/classroom.webp","12811029ac5b1a5f78c7ac47"],["art/dog.webp","21688fce2f57a031446c56d2"],["art/duck.webp","e635a2d80fb2de24ce88b8b9"],["art/egg.webp","0a5f8b25622503adf5340f6a"],["art/find.webp","5dc4d17063ff0047800800b5"],["art/fish.webp","998b4ee3cfaf53e7725aecf2"],["art/fox.webp","872e7b1b41ede213154a9240"],["art/games.webp","cbc40790c2e66a78469f7d23"],["art/listen.webp","6f5bf2930bc586867fe8862d"],["art/match.webp","6b8de9a683c08a33bf5e27d7"],["art/meadow-tall.webp","e9b4341f565d26bb83c5be20"],["art/meadow.webp","7d83ab0b3d73921c5253c0a8"],["art/milk.webp","eb6879ea862e44f27101bd32"],["art/moon.webp","fd9d7d377fdef605925bc48f"],["art/rabbit.webp","3f2bae40e8996b833b538b62"],["art/red.webp","2d665552999368a8d2faa048"],["art/repeat.webp","5199343cd0e0ed01928008d3"],["art/reward.webp","477561cf458ac956b9e6db93"],["art/star.webp","fae4bc10526ec0e6661dd890"],["art/strawberry.webp","0956740d016554f86ca68b8b"],["art/sun.webp","e72dcf564240c55e9d325b47"],["art/teddy-bear.webp","499dcb024cbc54ac762af223"],["art/yellow.webp","1194562346663849835d70a7"],["assets/fredoka-latin-600-normal-C4zohCW5.woff2","b62f2898de150f019961f488"],["assets/fredoka-latin-600-normal-CcrEjrB4.woff","ca6f7ba0a393960b2a303675"],["assets/fredoka-latin-700-normal-BOIZVyIN.woff2","ee61b48acab42fcfee4e1c39"],["assets/fredoka-latin-700-normal-C8FeHd3X.woff","931dcf080063f94fcf3db314"],["assets/index-CqNHP8Ml.js","575839ef9ffa26cfa130f8fd"],["assets/index-cdPrzsKa.css","9dee27ea8b19dd8fab135e98"],["assets/nunito-latin-900-normal-BVB1fGs6.woff2","9ca32f5d8334579387361096"],["assets/nunito-latin-900-normal-CVn49sIn.woff","001c1d9c9147801a37b9e22c"],["audio/apple.mp3","c51e4283a68c8b1c26bb48dc"],["audio/ball.mp3","d6e0d73da9b43cfe5c4b0607"],["audio/banana.mp3","27c004ccfd4a46bb9e77a155"],["audio/bird.mp3","e25eea9d24142c642ac3b74f"],["audio/blue.mp3","14be77140ec3441987b38115"],["audio/bread.mp3","609d867e9a33a2d956b7fff2"],["audio/bye-bye.mp3","557eb1771bc04e8a11134ddc"],["audio/can-you-help-me.mp3","4bc6b9b1102e55074ac85947"],["audio/can-you-say-apple.mp3","49400dcb782f86eecaa935af"],["audio/can-you-say-ball.mp3","1c5cb3682653e14b95fd3a3f"],["audio/can-you-say-banana.mp3","29632defe8707afbb497aa61"],["audio/can-you-say-bird.mp3","4520b20f49fd0f378900b405"],["audio/can-you-say-blue.mp3","16af9cf4011437a8d5601ffa"],["audio/can-you-say-bread.mp3","d4228d068b8d6296c9dcd950"],["audio/can-you-say-car.mp3","bb97cfa81f073154a6478de8"],["audio/can-you-say-cat.mp3","77b622d97f1283cc5f71abd0"],["audio/can-you-say-dog.mp3","397f4766a49b4ad013f29316"],["audio/can-you-say-duck.mp3","c600ed8af07e710157a62b1c"],["audio/can-you-say-egg.mp3","d7c92c8bbcc468dbe74f9ce6"],["audio/can-you-say-fish.mp3","8d74a7db9cfd2964c232d418"],["audio/can-you-say-milk.mp3","a7c21f24a0276e154fc06ad7"],["audio/can-you-say-moon.mp3","7459dde7ed098f9690024c39"],["audio/can-you-say-rabbit.mp3","277c62fb5d7c6905f5d7b188"],["audio/can-you-say-red.mp3","d406b7839523c0c36d7d6c1a"],["audio/can-you-say-star.mp3","6977880ab92e2508bd51d866"],["audio/can-you-say-strawberry.mp3","53dcbccfc039db05eec7bb1b"],["audio/can-you-say-sun.mp3","4e07632a04b8d2ee7509cdac"],["audio/can-you-say-teddy-bear.mp3","4000093584d15d390ed89ed7"],["audio/can-you-say-yellow.mp3","22bd8f00f34bacf172638010"],["audio/car.mp3","b78894edfa1323c3aaa44fb6"],["audio/cat.mp3","59289da2ed6b3c5e4d4281cf"],["audio/catch-the-ball.mp3","fd586c1263cd92a207fb21ec"],["audio/crack-the-egg.mp3","e1df35c04bd9521002f08d94"],["audio/dog.mp3","f0beaf10a12d502564337dc3"],["audio/drink-your-milk.mp3","6b4d5207697b09ab076ab6e2"],["audio/duck.mp3","a2876bc9fae9c84ffce20e9d"],["audio/egg.mp3","dca2c02be40a8169ff0c0bc0"],["audio/find-blue.mp3","5a92dc08b328290bb26291c8"],["audio/find-red.mp3","acaf33fc7bcc201eaec24ca3"],["audio/find-something-yellow.mp3","caca499f47b3150a13d99a2a"],["audio/find-the-apple.mp3","852ada48aceea8d9872a50d4"],["audio/find-the-ball.mp3","fbd9fbe23ad3fc785d09607e"],["audio/find-the-banana.mp3","96f769b47c984c41aad443be"],["audio/find-the-bird.mp3","a77f89f483d61d979dd9d45e"],["audio/find-the-bread.mp3","6db8956911261ee1054315a4"],["audio/find-the-car.mp3","2ae02e88990a3fbcfb3012f2"],["audio/find-the-cat.mp3","499e41a0ed8cbae35bea6fb0"],["audio/find-the-dog.mp3","cc3902748673280774b441fe"],["audio/find-the-duck.mp3","7893d7dc1c7e82ca133affcc"],["audio/find-the-egg.mp3","5d1c63695d649f286945b3e1"],["audio/find-the-fish.mp3","f52cd2e72041b2b0c33f56dc"],["audio/find-the-milk.mp3","f0103d106abecae3d9cac210"],["audio/find-the-moon.mp3","c5881fbd0b8d51226eb0ed02"],["audio/find-the-rabbit.mp3","8f27837f34199c6b33e77872"],["audio/find-the-star.mp3","61a56309573311f0625ec6f1"],["audio/find-the-strawberry.mp3","1cc006cce67f90e331d72e6f"],["audio/find-the-sun.mp3","e82e32a6b0400ea98cddc81b"],["audio/find-the-teddy-bear.mp3","d578f4e4f390b1b4d05cb8ea"],["audio/find-yellow.mp3","86c43e1e45dabb5ae65f0fe2"],["audio/fish.mp3","29cdcc7afc2d4ef2fc9fc6d1"],["audio/fly-like-a-bird.mp3","62460a3b7d9bd33575be24c9"],["audio/good-night-moon.mp3","7d1b84b7f05b509f98069c2b"],["audio/great-job.mp3","d54c918ff04c6c55a8174033"],["audio/hello-i-am-mia.mp3","d58760e861aa0bccb7762ef3"],["audio/hello-im-milo.mp3","4151c7b0a2d3a1ad00ad17c6"],["audio/hello.mp3","3f01c7c2990566b142ea3610"],["audio/hop-like-a-rabbit.mp3","a7e7073debb4e3dc1ff5d928"],["audio/hug-the-teddy-bear.mp3","acd29f271f626c67100d2e07"],["audio/its-a-ball.mp3","148c45422575e101c2914307"],["audio/its-a-banana.mp3","1f262b64daa72c60af466f26"],["audio/its-a-bird.mp3","6c42436290851b54491f9b96"],["audio/its-a-car.mp3","52f31e5485741a658f7b24fd"],["audio/its-a-cat.mp3","6c24fe7763b4a613375ae299"],["audio/its-a-dog.mp3","3d02694fbb31c367cf05b286"],["audio/its-a-duck.mp3","b286492355b577216fe89b94"],["audio/its-a-fish.mp3","241ce2e528886059c1678606"],["audio/its-a-rabbit.mp3","8e186a6f4bb3654ae6bec3b7"],["audio/its-a-star.mp3","9fcca012ac6ecf58bfc3dd24"],["audio/its-a-strawberry.mp3","52bf0d2fffa30bd6596ff84d"],["audio/its-a-teddy-bear.mp3","9dd812e94e37c95ace6592c2"],["audio/its-an-apple.mp3","876046173aa04785c80e8bf0"],["audio/its-an-egg.mp3","79c7a7be8b7455b6d0ba17ff"],["audio/its-blue.mp3","254be12993bc6095406b4155"],["audio/its-bread.mp3","426725cfb5fe18cb3e2ed210"],["audio/its-milk.mp3","4d290724459d91cbea32d602"],["audio/its-red.mp3","15e11c905aeca7e771219f6d"],["audio/its-the-moon.mp3","5522982f2275cdaa960719cc"],["audio/its-the-sun.mp3","b6cb13425114ea8ef88ef330"],["audio/its-yellow.mp3","c9f1e22d7359ec53ab9f0ad7"],["audio/lets-learn-together.mp3","14e5b35d5fd4d2ddfc6b65a6"],["audio/lets-make-a-match.mp3","571ebd245c3386d5512503d7"],["audio/lets-play.mp3","1273c18faeb11591365b543e"],["audio/listen.mp3","00971bbc34b015360a116417"],["audio/look.mp3","2bdda3018880e540228d1bf7"],["audio/milk.mp3","1f5f216b11c2c6f14b2d1dc8"],["audio/moon.mp3","b5578a7d214a0ae218784595"],["audio/one-more-time.mp3","55ba490c69a9be14fa91d806"],["audio/peel-the-banana.mp3","247b7902157d24185d7e60a9"],["audio/point-to-something-blue.mp3","d5a0929f0423cab78132ac42"],["audio/rabbit.mp3","5148af24457d244f883c3047"],["audio/ready.mp3","9e3fed4549d9530bd6b0fcc2"],["audio/red.mp3","9e26f53d95d0efa3ce52383c"],["audio/see-you-soon.mp3","20676f8a267cd7f13ad88a75"],["audio/show-me-something-red.mp3","6d9a856b9d825c3b114891c1"],["audio/star.mp3","33cebf281359466802db7328"],["audio/strawberry.mp3","6efbeff204f7892f9d6fce19"],["audio/sun.mp3","b581c53d2fcf9a71b2102113"],["audio/swim-like-a-fish.mp3","318987f2976c48c7f1163b5e"],["audio/take-a-bite-of-bread.mp3","9f5d89f72341252ec9118d61"],["audio/tap-the-bubbles.mp3","c4bd75a3885f53493aff041b"],["audio/teddy-bear.mp3","c0b67cc783e4c6f00b2140ea"],["audio/the-apple-is-red.mp3","a6af0198fde36420ae025b73"],["audio/the-car-goes-beep-beep.mp3","3fc3e3503247ad1010303b55"],["audio/the-cat-says-meow.mp3","aa31a279e875e04a7181b30c"],["audio/the-dog-says-woof.mp3","f9410db29917d5f51b2838f1"],["audio/the-duck-says-quack.mp3","11212ad7b6210e8be149ee36"],["audio/the-strawberry-is-sweet.mp3","d39ad1be0074b692da30500f"],["audio/the-sun-is-bright.mp3","811a6d56c2672000bd3d2adf"],["audio/try-again.mp3","c4bd2e15c84d5a160c92f5fd"],["audio/twinkle-little-star.mp3","8e57c5dc0a76ff089d362ef1"],["audio/well-done.mp3","e5cc22784cf3439ca4aeb3e8"],["audio/yellow.mp3","e0c6806abee872487364ecdb"],["audio/you-did-it.mp3","97c54fd07a52d197a7d83cb4"],["audio/your-turn.mp3","a4408b0fec3a0d1a9abb8757"],["icons/apple-touch-icon.png","122ed4c583f3e858522486e9"],["icons/icon-192.png","54fe89b5f94c5c0c57f041aa"],["icons/icon-512.png","4c7c75447d662cdda36513a4"],["index.html","c64a6316272e9597cf47bf28"],["manifest.webmanifest","75d0e57ebba1356ef2959113"],["notices.txt","c1f32c804c543fc7f2952596"]])
