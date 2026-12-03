(() => {
    'use strict';
    const version = '0.6.0';
    const scriptURL = new URL('trainer.js', document.currentScript.src);
    scriptURL.searchParams.set('v', version);
    const status = window.MDZ_MODPACK = { version, trainerVersion: null, state: 'waiting' };
    if (new URLSearchParams(location.search).get('mods') === 'off') {
        status.state = 'disabled';
        return;
    }
    const started = Date.now();
    const matches = (runtime) => {
        if (!runtime || !Array.isArray(runtime.S)) return false;
        if (!['Yn', 'Hc', 'tj', 'zt', '$o', '$e', 'cH'].every(key => typeof runtime[key] === 'function')) return false;
        const types = runtime.types;
        return [3076932905641022, 4689448863196627, 5285210727440856, 2526634422429725].every(sid => types?.t181?.ms?.includes(sid))
            && types?.t52?.ms?.includes(299515400119485)
            && types?.t43?.ms?.includes(5818209172234415)
            && ['t198','t234','t194','t235','t228','t236'].every(id => types?.[id]?.be)
            && types?.t809?.oc && types?.t815?.oc && types?.t920?.oc;
    };
    const fail = (message) => {
        status.state = 'error';
        status.error = message;
        console.warn('[MDZ Mod Pack]', message);
    };
    function checkTrainer() {
        const trainer = window.MDZ_TRAINER;
        status.trainerVersion = trainer?.version ?? null;
        if (!trainer) {
            fail('Trainer não inicializado.');
        } else if (status.trainerVersion !== version) {
            fail('Esperado v' + version + '. Versão carregada: ' + (status.trainerVersion ?? 'desconhecida') + '.');
        } else {
            status.state = 'ready';
            console.info('[MDZ Mod Pack] v' + status.trainerVersion + ' pronto. F8 para abrir.');
        }
    }
    function start() {
        if (status.state !== 'waiting') return;
        let ready = false;
        try {
            ready = Boolean(document.body && matches(window.cr_getC2Runtime?.()));
        } catch (_) { /* Runtime is still starting. */ }
        if (!ready) {
            if (Date.now() - started >= 120000) {
                fail('Runtime Plus 1.2 indisponível ou incompatível; jogo original preservado.');
                return;
            }
            setTimeout(start, 250);
            return;
        }
        if (window.MDZ_TRAINER?.version === version) {
            checkTrainer();
            return;
        }
        status.state = 'loading';
        const script = document.createElement('script');
        script.src = scriptURL.href;
        script.onload = checkTrainer;
        script.onerror = () => fail('Falha ao carregar trainer.js.');
        document.head.append(script);
    }
    start();
})();
