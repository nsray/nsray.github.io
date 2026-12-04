import { HOME_HTML, NOT_FOUND_HTML } from './content';
import { INSTRUCTIONS_HTML } from './instructions';
import { initBomb } from './bomb';
import { initMain } from './main';
import { mountPortrait } from './portrait';

const root = document.getElementById('app');
if (root) {
    const page = root.getAttribute('data-page') ?? 'home';
    root.innerHTML =
        page === '404'
            ? NOT_FOUND_HTML
            : page === 'instructions'
              ? INSTRUCTIONS_HTML
              : HOME_HTML;
}
try { mountPortrait(); } catch (err) { console.warn('portrait unavailable:', err); }
try { initBomb(); } catch (err) { console.warn('bomb fx unavailable:', err); }
try { initMain(); } catch (err) { console.warn('main engine unavailable:', err); }
