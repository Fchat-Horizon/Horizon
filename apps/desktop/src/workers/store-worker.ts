// Entry point for the profile store web worker (storeWorkerEndpoint.js).
//
// web workers get their own JS context with their own copy of every module, so calling setLogger in the renderer does fuck all for the worker's copy of helpers/log.
// we can't call setLogger in store.worker.endpoint.ts either, since that's shared learn/ code and would just drag electron-log right back into it.
// so this file only exists to hook up electron-log before the actual worker code loads. Without it, IndexedStore's logging ends up in the worker's console instead of the log file.
// Have fun doing this in other build targets too :^)
import '../common/logging';
import '../../../../packages/client/src/learn/store/worker/store.worker.endpoint';
