import { initLogLevel } from '../../common/logging';
import * as qs from 'querystring';
import log from 'electron-log';

import { GeneralSettings } from '../../common/common';
import Window from './Window.vue';
import Vue from 'vue';

log.info('init.window');

const params = <{ [key: string]: string | undefined }>(
  qs.parse(window.location.search.substring(1))
);
const settings = <GeneralSettings>JSON.parse(params['settings']!);
const importHint = params['import'];

initLogLevel(settings.risingSystemLogLevel);

log.info('init.window.vue', Vue.version);

export default new Window({
  el: '#app',
  data: { settings, importHint }
});

log.debug('init.window.vue.done');
