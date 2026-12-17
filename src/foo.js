import { vuepo } from '@vuepo/core/vite-client';

export function foo () {
    return vuepo.gettext('Hello from down there!');
}
