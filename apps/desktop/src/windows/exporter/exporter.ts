import { initLogLevel } from '../../common/logging';
import * as qs from 'querystring';
import log from 'electron-log'; //tslint:disable-line:match-default-export-name

import { GeneralSettings } from '../../common/common';
import ExporterWindow from './Exporter.vue';

log.info('init.exporter');

const params = <{ [key: string]: string | undefined }>(
  qs.parse(window.location.search.slice(1))
);
const settings = <GeneralSettings>JSON.parse(params['settings']!);
const importHint = params['import'];

initLogLevel(settings.risingSystemLogLevel);

log.info('init.exporter.vue');

const exporterApp = new ExporterWindow({
  el: '#exporterWindow',
  data: { settings, importHint }
});

log.debug('init.exporter.vue.done');

export default exporterApp;
