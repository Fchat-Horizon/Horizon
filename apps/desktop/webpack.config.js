const path = require('path');
const fs = require('fs');
const { execSync } = require('child_process');
const { EsbuildPlugin } = require('esbuild-loader');
const VueLoaderPlugin = require('vue-loader/lib/plugin');
const CopyPlugin = require('copy-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const ForkTsCheckerWebpackPlugin = require('fork-ts-checker-webpack-plugin');
const packageJson = require('./package.json');
const { DefinePlugin, Compilation } = require('webpack');
const APP_VERSION = process.env.APP_VERSION || packageJson.version;
const APP_COMMIT =
  process.env.APP_COMMIT ||
  (() => {
    try {
      return execSync('git rev-parse --short HEAD', {
        cwd: path.resolve(__dirname, '../..'),
        stdio: ['ignore', 'pipe', 'ignore']
      })
        .toString()
        .trim();
    } catch (error) {
      return 'unknown';
    }
  })();

const nodeModulesPath = path.resolve(__dirname, '../../node_modules');

// ! Keep in sync with tsconfig.paths.json
const alias = {
  '@horizon/client': path.resolve(__dirname, '../../packages/client/src'),
  '@horizon/core': path.resolve(__dirname, '../../packages/core/src')
};

const outputPath = __dirname + '/app';
const tsconfigMain = path.join(__dirname, 'tsconfig-main.json');
const tsconfigRenderer = path.join(__dirname, 'tsconfig-renderer.json');

const sharedConfig = {
  snapshot: {
    managedPaths: [nodeModulesPath, path.resolve(__dirname, 'node_modules')]
  }
};

const watchOptions = {
  ignored: [
    '**/node_modules/**',
    '**/.git/**',
    '**/app/**',
    '**/dist/**',
    '**/build/**',
    '**/.pnpm-store/**'
  ],
  aggregateTimeout: 300
};

const sharedBuildDeps = [
  __filename,
  path.resolve(__dirname, '../..', 'pnpm-lock.yaml'),
  path.resolve(__dirname, '../..', 'tsconfig.json'),
  path.resolve(__dirname, '../..', 'tsconfig.paths.json')
];

const createDefinePlugin = () =>
  new DefinePlugin({
    'process.env.APP_VERSION': JSON.stringify(APP_VERSION),
    'process.env.APP_COMMIT': JSON.stringify(APP_COMMIT)
  });

const esbuildRule = (tsconfig, options) => ({
  test: /\.ts$/,
  loader: 'esbuild-loader',
  options: { ...options, target: 'es2022', tsconfig }
});

const staticFileRule = {
  test: /\.(png|ico|html)$/,
  type: 'asset/resource',
  generator: { filename: '[name][ext]' }
};

const cssLoader = { loader: 'css-loader', options: { esModule: false } };

const sassLoader = {
  loader: 'sass-loader',
  options: {
    // ! webpack.js has to close() the compiler or the sass process never exits
    api: 'modern-compiler',
    warnRuleAsWarning: false,
    sassOptions: {
      quietDeps: true,
      silenceDeprecations: [
        'import',
        'color-functions',
        'global-builtin',
        'slash-div',
        'function-units',
        'if-function'
      ],
      verbose: false
    }
  }
};

const copyDir = (...segments) => ({
  from: path
    .resolve(__dirname, '../..', ...segments, '**', '*')
    .replace(/\\/g, '/'),
  to: path.join(segments[segments.length - 1]),
  context: path.resolve(__dirname, '../..', ...segments)
});

// * style-only entries still get a js file that nothing ever loads
class RemoveEmptyStyleScriptsPlugin {
  constructor(entryNames) {
    this.entryNames = entryNames;
  }

  apply(compiler) {
    compiler.hooks.thisCompilation.tap(
      'RemoveEmptyStyleScriptsPlugin',
      compilation => {
        compilation.hooks.processAssets.tap(
          {
            name: 'RemoveEmptyStyleScriptsPlugin',
            stage: Compilation.PROCESS_ASSETS_STAGE_PRE_PROCESS
          },
          () => {
            for (const name of this.entryNames) {
              const entrypoint = compilation.entrypoints.get(name);
              if (!entrypoint) continue;
              for (const file of [...entrypoint.getEntrypointChunk().files]) {
                if (file.endsWith('.js')) compilation.deleteAsset(file);
              }
            }
          }
        );
      }
    );
  }
}

const createStoreWorkerConfig = () => ({
  entry: [path.join(__dirname, 'src/workers/store-worker.ts')],
  output: {
    path: outputPath,
    filename: 'storeWorkerEndpoint.js',
    globalObject: 'this'
  },
  context: __dirname,
  target: 'electron-renderer',
  node: {
    global: true
  },
  module: {
    rules: [esbuildRule(tsconfigRenderer, { loader: 'ts' })]
  },
  plugins: [createDefinePlugin()],
  resolve: {
    extensions: ['.ts', '.js'],
    alias
  },
  experiments: { cacheUnaffected: true }
});

const createMainConfig = () => ({
  entry: {
    main: path.join(__dirname, 'src/main/main.ts'),
    'sync-worker': path.join(__dirname, 'src/main/services/sync/worker.ts')
  },
  output: {
    path: outputPath,
    filename: '[name].js'
  },
  context: __dirname,
  target: 'electron-main',
  module: {
    rules: [esbuildRule(tsconfigMain, {}), staticFileRule]
  },
  node: {
    __dirname: false,
    __filename: false
  },
  plugins: [createDefinePlugin()],
  resolve: {
    extensions: ['.ts', '.js'],
    alias
  },
  experiments: { cacheUnaffected: true }
});

const createRendererConfig = () => ({
  entry: {
    chat: path.join(__dirname, 'src/windows/chat/chat.ts'),
    window: path.join(__dirname, 'src/windows/frame/window.ts'),
    changelog: path.join(__dirname, 'src/windows/changelog/changelog.ts'),
    exporter: path.join(__dirname, 'src/windows/exporter/exporter.ts'),
    about: path.join(__dirname, 'src/windows/about/about.ts')
  },
  output: {
    path: outputPath,
    publicPath: './',
    filename: '[name].js'
  },
  context: __dirname,
  target: 'electron-renderer',
  module: {
    rules: [
      {
        test: /\.vue$/,
        loader: 'vue-loader',
        options: {
          compilerOptions: {
            preserveWhitespace: false
          }
        }
      },
      esbuildRule(tsconfigRenderer, { loader: 'ts' }),
      {
        test: /\.(eot|ttf|woff2?|svg)$/,
        type: 'asset/resource',
        generator: { filename: '[hash][ext]' }
      },
      {
        test: /\.(wav|mp3|ogg)$/,
        exclude: /sound-themes/,
        type: 'asset/resource',
        generator: { filename: 'sounds/[name][ext]' }
      },
      staticFileRule,
      {
        test: /\.vue\.scss/,
        use: ['vue-style-loader', cssLoader, sassLoader]
      },
      {
        test: /\.vue\.css/,
        use: ['vue-style-loader', cssLoader]
      },
      {
        test: /\.scss$/,
        exclude: /\.vue$/,
        use: [MiniCssExtractPlugin.loader, cssLoader, sassLoader]
      },
      { resourceQuery: /^\?raw$/, type: 'asset/source' }
    ]
  },
  node: {
    __dirname: false,
    __filename: false
  },
  plugins: [
    createDefinePlugin(),
    new VueLoaderPlugin(),
    new MiniCssExtractPlugin({
      filename: '[name].css'
    }),
    new CopyPlugin({
      patterns: [
        copyDir('assets'),
        copyDir('packages', 'client', 'src', 'chat', 'sound-themes'),
        ...[
          'src/windows/chat/index.html',
          'src/windows/frame/window.html',
          'src/windows/changelog/changelog.html',
          'src/windows/exporter/exporter.html',
          'src/windows/about/about.html',
          'build/tray@2x.png'
        ].map(file => ({
          from: path.join(__dirname, file),
          to: path.basename(file)
        })),
        {
          from: path.resolve(__dirname, '../..', 'CHANGELOG.md'),
          to: 'CHANGELOG.md'
        },
        {
          from: path.join(__dirname, 'package.json'),
          to: 'package.json',
          transform(content) {
            const json = JSON.parse(content.toString());
            delete json.build; // Remove the "build" field
            return JSON.stringify(json, null, 2);
          }
        }
      ]
    })
  ],
  resolve: {
    extensions: ['.ts', '.js', '.vue', '.css'],
    alias
  },
  experiments: { cacheUnaffected: true },
  optimization: {
    splitChunks: { chunks: 'all', minChunks: 2, name: 'common' }
  }
});

module.exports = function (mode) {
  const storeWorkerEndpointConfig = createStoreWorkerConfig();
  const mainConfig = createMainConfig();
  const rendererConfig = createRendererConfig();

  const themesDir = path.join(__dirname, '../../packages/styles/themes/chat');
  const themes = fs.readdirSync(themesDir);

  // Create entry points for themes
  const themeEntries = {};
  for (const theme of themes) {
    if (!theme.endsWith('.scss')) continue;
    const absPath = path.join(themesDir, theme);
    const themeName = theme.replace('.scss', '');
    themeEntries[`themes/${themeName}`] = absPath;
  }

  // Add fa.scss entry
  const faPath = path.join(themesDir, '../../fa.scss');
  themeEntries['fa'] = faPath;

  rendererConfig.entry = {
    ...rendererConfig.entry,
    ...themeEntries
  };

  rendererConfig.plugins.push(
    new RemoveEmptyStyleScriptsPlugin(Object.keys(themeEntries))
  );

  // Block one-shot builds on type errors; keep watch async for fast rebuilds
  const createTypeChecker = configFile =>
    new ForkTsCheckerWebpackPlugin({
      async: mode === 'watch',
      typescript: { configFile }
    });
  mainConfig.plugins.push(createTypeChecker(tsconfigMain));
  rendererConfig.plugins.push(createTypeChecker(tsconfigRenderer));

  const isProduction = mode === 'production';
  if (isProduction) process.env.NODE_ENV = 'production';
  const esbuildMinifier = new EsbuildPlugin({ target: 'es2022' });

  const configs = [
    [mainConfig, 'main', tsconfigMain],
    [rendererConfig, 'renderer', tsconfigRenderer],
    [storeWorkerEndpointConfig, 'store-worker', tsconfigRenderer]
  ];
  for (const [cfg, name, tsconfig] of configs) {
    Object.assign(cfg, sharedConfig);
    cfg.watchOptions = watchOptions;
    // * no point on ci, every run there starts from a clean checkout
    if (!process.env.CI) {
      // ^ no version/commit here, DefinePlugin already rebuilds what reads them
      cfg.cache = {
        type: 'filesystem',
        name: `${name}-${mode}`,
        buildDependencies: {
          config: [...sharedBuildDeps, tsconfig]
        }
      };
    }
    if (isProduction) {
      cfg.devtool = false;
      cfg.optimization = {
        ...cfg.optimization,
        // ! numeric chunk ids are only unique per config, and all three
        // write their chunks into the same folder
        chunkIds: 'named',
        minimizer: [esbuildMinifier]
      };
    } else {
      cfg.devtool = 'eval-cheap-module-source-map';
      cfg.output.pathinfo = false;
    }
  }
  if (isProduction) {
    rendererConfig.optimization.minimizer = [
      new EsbuildPlugin({ target: 'es2022', css: true })
    ];
  }

  return [storeWorkerEndpointConfig, mainConfig, rendererConfig];
};
