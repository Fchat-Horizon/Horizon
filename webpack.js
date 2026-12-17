const fs = require('fs');
const webpack = require('webpack');
const path = require('path');

const mode = process.argv[2];
let config = require(path.resolve(process.argv[3] || 'webpack.config'));
if (typeof config === 'function') config = config(mode);
config = Array.isArray(config) ? config : [config];
for (const item of config) item.mode = mode === 'watch' ? 'development' : mode;

// ! cache gets saved on unref'd idle timers, so the process can exit before
// it's written unless we close()
let closing = false;
function closeCompiler(done) {
  if (closing) return;
  closing = true;
  compiler.close(closeErr => {
    if (closeErr) console.error(closeErr);
    done();
  });
}

let lastHash = null;
function compilerCallback(err, stats) {
  if (mode !== 'watch' || err) compiler.purgeInputFileSystem();
  if (err) {
    lastHash = null;
    console.error(err.stack || err);
    if (err.details) console.error(err.details);
    closeCompiler(() => process.exit(1));
    return;
  }
  if (stats.hash !== lastHash) {
    lastHash = stats.hash;
    const statsString = stats.toString({
      colors: require('supports-color'),
      context: config[0].context,
      cached: false,
      cachedAssets: false,
      exclude: ['node_modules'],
      timings: true
    });
    if (statsString) process.stdout.write(statsString + '\n');
  }

  if (mode !== 'watch' && stats.hasErrors()) {
    process.exitCode = 2;
    const failed = stats.stats.find(s => s.hasErrors());
    console.error(
      'FULL ERROR',
      failed.compilation.errors[0] ||
        failed.compilation.children
          .map(c => c.errors[0])
          .find(e => e !== undefined)
    );
  }

  if (mode !== 'watch') closeCompiler(() => {});
}

if (mode === 'production') {
  // ^ not output.clean, the configs share one folder and would wipe each
  // other's files
  for (const dir of new Set(config.map(item => item.output.path)))
    fs.rmSync(dir, { recursive: true, force: true, maxRetries: 5 });
}

const compiler = webpack(config);
if (mode === 'watch')
  compiler.watch(config[0].watchOptions || {}, compilerCallback);
else compiler.run(compilerCallback);

if (mode === 'watch') {
  const onSignal = () => {
    // * mid-build there's nothing worth saving, and waiting on it can hang
    const busy = compiler.compilers.some(c => c.watching && c.watching.running);
    if (closing || busy) process.exit(130);
    closeCompiler(() => process.exit(0));
  };
  process.on('SIGINT', onSignal);
  process.on('SIGTERM', onSignal);
}
