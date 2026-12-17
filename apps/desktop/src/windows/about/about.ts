import { initLogLevel } from '../../common/logging';
import * as qs from 'querystring';
import log from 'electron-log'; //tslint:disable-line:match-default-export-name

import { GeneralSettings } from '../../common/common';
import About from './About.vue';
import Vue from 'vue';

log.info('init.about');

const params = <{ [key: string]: string | undefined }>(
  qs.parse(window.location.search.substr(1))
);
const settings = <GeneralSettings>JSON.parse(params['settings'] || '{}');
const appCommit = params['commit'] || process.env.APP_COMMIT || 'unknown';
const appVersion = params['version'] || process.env.APP_VERSION || 'unknown';

initLogLevel(settings.risingSystemLogLevel);

log.info('init.about.vue', Vue.version);

new About({
  el: '#about',
  data: { settings, appCommit, appVersion }
});

log.debug('init.about.vue.done');
