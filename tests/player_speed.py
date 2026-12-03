"""Browser regression for the Plus 1.2 WASD controls. Start the game server before running."""

import math
import os
import statistics
import sys

from playwright.sync_api import sync_playwright


# Read world coordinates after each game tick. The camera follows the character.
RECORD_STEPS = """() => {
    const runtime = cr_getC2Runtime();
    const player = runtime.types.t181.q[0];
    const base = runtime.types.t193.q[0];
    let tick = runtime.Vd, x = player.x, y = player.y;
    const samples = window.walkSamples = [];
    function sample() {
        if (runtime.Vd !== tick) {
            const distance = Math.hypot(player.x - x, player.y - y);
            const dt = runtime.Id(base);
            if (distance > 0 && dt > 0) samples.push([distance / dt, dt]);
            tick = runtime.Vd; x = player.x; y = player.y;
        }
        if (samples.length < 24) requestAnimationFrame(sample);
    }
    requestAnimationFrame(sample);
}"""


def walk(page, key):
    page.evaluate(RECORD_STEPS)
    page.keyboard.down(key)
    try:
        page.wait_for_function('window.walkSamples.length >= 24', timeout=10000)
    finally:
        page.keyboard.up(key)
    samples = page.evaluate('window.walkSamples')
    acceleration = statistics.median((samples[i][0] - samples[i-1][0]) / samples[i][1] for i in (1, 2, 3))
    top_speed = statistics.median(speed for speed, _ in samples[-5:])
    return acceleration, top_speed


def set_speed(page, factor):
    page.keyboard.press('F8')
    page.get_by_role('button', name='Personagem', exact=True).click()
    if factor == 1:
        page.get_by_role('button', name='Restaurar velocidade normal', exact=True).click()
    else:
        page.get_by_label('Velocidade de movimento (multiplicador)').fill(str(factor))
        page.get_by_role('button', name='Aplicar velocidade', exact=True).click()
    page.get_by_role('button', name='×', exact=True).click()


def check_movement(page, url):
    # Native menu buttons are rendered on the canvas at this viewport size.
    page.set_viewport_size({'width': 1100, 'height': 760})
    page.goto(url, wait_until='domcontentloaded', timeout=90000)
    page.wait_for_function("window.MDZ_MODPACK?.state === 'ready' && cr_getC2Runtime()?.wa?.name === 'Menu'", timeout=120000)
    page.wait_for_timeout(3500)  # Opening menu animation.
    page.mouse.click(550, 377)  # New game
    page.wait_for_timeout(500)
    page.mouse.click(450, 340)  # Novice
    page.wait_for_timeout(350)
    page.mouse.click(648, 448)  # Start
    page.wait_for_function("""() => {
        const runtime = cr_getC2Runtime();
        return runtime.wa?.name === 'Map' && runtime.types.t181.q.length
            && runtime.rk[212917825330089].bi() === 0;  // level_loading
    }""", timeout=90000)
    page.wait_for_timeout(700)
    page.mouse.click(1072, 72)  # Options
    page.wait_for_timeout(600)
    for mode in (1, 2):  # Tap → Stick → WASD in a new profile.
        page.mouse.click(550, 378, delay=80)
        page.wait_for_function('cr_getC2Runtime().rk[251385186655032].bi() === ' + str(mode))
        page.wait_for_timeout(600)
    page.mouse.click(550, 517)  # Resume
    page.wait_for_timeout(400)

    baseline = walk(page, 's')
    set_speed(page, 3)
    fast = walk(page, 'w')
    set_speed(page, 1)
    restored = walk(page, 's')
    for label, values, factor in [('3×', fast, 3), ('restored 1×', restored, 1)]:
        for field, value, native in zip(('acceleration', 'steady speed'), values, baseline):
            assert native > 0 and math.isclose(value / native, factor, rel_tol=0.1), (label, field, native, value)
    print(f'Acceleration and steady speed: 1× {baseline}, 3× {fast}, restored {restored}')


if __name__ == '__main__':
    with sync_playwright() as playwright:
        with playwright.chromium.launch(executable_path=os.getenv('CHROME_PATH')) as browser:
            check_movement(browser.new_page(), sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:8080/')
