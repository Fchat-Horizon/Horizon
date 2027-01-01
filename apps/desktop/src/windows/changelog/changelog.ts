import { initLogLevel } from '../../common/logging';
import * as qs from 'querystring';
import log from 'electron-log';

import { GeneralSettings } from '../../common/common';
import Changelog from './Changelog.vue';

log.info('init.changelog');

const params = <{ [key: string]: string | undefined }>(
  qs.parse(window.location.search.substring(1))
);
const settings = <GeneralSettings>JSON.parse(params['settings']!);

const updateVersion = params['updateVer'];
const updateMode = params['updateMode'] || 'auto';
const fromVersion = params['fromVer'] || undefined;

initLogLevel(settings.risingSystemLogLevel);

log.info('init.changelog.vue');

new Changelog({
  el: '#changelog',
  data: { settings, updateVersion, updateMode, fromVersion }
});

log.debug('init.changelog.vue.done');
