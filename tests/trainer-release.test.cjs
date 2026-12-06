const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const vm = require('node:vm');

const read = path => readFileSync(join(__dirname, '..', 'docs', path), 'utf8');
const scope = 'https://example.test/MiniDayZ/';
const loaderPath = read('index.html').match(/<script src="(mods\/loader\.js[^" ]*)"/)[1];
const version = new URL(loaderPath, scope).searchParams.get('v');

function bootLoader(existingTrainer) {
    const runtime = { S: [], types: {
        t181: { ms: [3076932905641022, 4689448863196627, 5285210727440856, 2526634422429725] },
        t52: { ms: [299515400119485] }, t43: { ms: [5818209172234415] },
    } };
    for (const name of ['Yn', 'Hc', 'tj', 'zt', '$o', '$e', 'cH']) runtime[name] = () => {};
    for (const id of ['t198', 't234', 't194', 't235', 't228', 't236']) runtime.types[id] = { be: true };
    for (const id of ['t809', 't815', 't920']) runtime.types[id] = { oc: true };
    const window = { MDZ_TRAINER: existingTrainer, cr_getC2Runtime: () => runtime };
    const scripts = [];
    const document = {
        body: {}, currentScript: { src: new URL(loaderPath, scope).href },
        createElement: () => ({}), head: { append: script => scripts.push(script) },
    };
    vm.runInNewContext(read('mods/loader.js'), { window, document, URL, URLSearchParams, location: new URL(scope) });
    return { window, scripts, status: window.MDZ_MODPACK };
}

test('entry point and offline cache request the same version of both scripts', () => {
    const { status, scripts } = bootLoader();
    assert.ok(version);
    assert.equal(status.version, version);
    assert.equal(scripts[0].src, scope + 'mods/trainer.js?v=' + version);
    const manifest = JSON.parse(read('offline.js').trimStart());
    assert.deepEqual(manifest.fileList.filter(path => path.startsWith('mods/')).sort(),
        [loaderPath, scripts[0].src.slice(scope.length)].sort());
    const declared = read('mods/trainer.js').match(/const version = '([^']+)'/)[1];
    assert.equal(declared, version);
});

test('a legacy trainer is replaced and a mismatched download never reports ready', () => {
    const { status, scripts } = bootLoader({});
    assert.equal(status.state, 'loading');
    scripts[0].onload();
    assert.equal(status.state, 'error');
    assert.equal(status.trainerVersion, null);

    const replacement = bootLoader({ version: '0.5.1' });
    replacement.window.MDZ_TRAINER = { version };
    replacement.scripts[0].onload();
    assert.equal(replacement.status.state, 'ready');
    assert.equal(replacement.status.trainerVersion, version);
    assert.equal(bootLoader(replacement.window.MDZ_TRAINER).scripts.length, 0);
});

test('overlapping downloads promote the newest cache in the game scope', async () => {
    const prefix = 'c2offline-' + scope + '-v';
    const caches = { keys: async () => [prefix + '10', 'c2offline-' + scope + 'other/-v20', prefix + '9'] };
    const self = { registration: { scope }, addEventListener() {} };
    const worker = vm.createContext({ self, caches, URL });
    vm.runInContext(read('sw.js'), worker);
    assert.deepEqual(Array.from(await worker.GetAvailableCacheNames()), [prefix + '9', prefix + '10']);
    assert.equal(worker.IsGameEntry(scope + '?mods=off'), true);
    assert.equal(worker.IsGameEntry(scope + 'index.html?trainer=' + version), true);
    assert.equal(worker.IsGameEntry(new URL('/index.html', scope)), false);
});

test('large offline updates fetch every file without exhausting the browser request limit', async () => {
    const files = Array.from({ length: 80 }, (_, i) => 'sprites/' + i + '.png');
    const written = new Map();
    const cache = { put: async (path, response) => written.set(path, response.url) };
    const self = { registration: { scope }, addEventListener() {} };
    const worker = vm.createContext({ self, caches: { open: async () => cache }, URL });
    vm.runInContext(read('sw.js'), worker);
    let active = 0;
    worker.fetchWithBypass = async url => {
        assert.ok(++active <= 16, 'too many concurrent requests');
        await new Promise(resolve => setImmediate(resolve));
        active--;
        return { ok: true, url };
    };
    await worker.CreateCacheFromFileList('new-version', files, true);
    assert.deepEqual([...written.entries()], files.map(url => [url, url]));
});
