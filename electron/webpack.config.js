const path = require('path');
const fs = require('fs');
const { execSync } = require('child_process');
const CssMinimizerPlugin = require('css-minimizer-webpack-plugin');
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
        cwd: path.resolve(__dirname, '..'),
        stdio: ['ignore', 'pipe', 'ignore']
      })
        .toString()
        .trim();
    } catch (error) {
      return 'unknown';
    }
  })();

const nodeModulesPath = path.resolve(__dirname, '../node_modules');
const outputPath = __dirname + '/app';
const tsconfigMain = path.join(__dirname, 'tsconfig-main.json');
const tsconfigRenderer = path.join(__dirname, 'tsconfig-renderer.json');
const trayIcon = path.join(__dirname, 'build', 'tray@2x.png');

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
  path.resolve(__dirname, '..', 'pnpm-lock.yaml'),
  path.resolve(__dirname, '..', 'tsconfig.json')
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

const cssLoader = { loader: 'css-loader', options: { esModule: false } };

const sassLoader = {
  loader: 'sass-loader',
  options: {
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
    .resolve(__dirname, '..', ...segments, '**', '*')
    .replace(/\\/g, '/'),
  to: path.join(segments[segments.length - 1]),
  context: path.resolve(__dirname, '..', ...segments)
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
  entry: [path.join(__dirname, 'store-worker.ts')],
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
    extensions: ['.ts', '.js']
  },
  experiments: { cacheUnaffected: true },
  optimization: {
    moduleIds: 'named',
    chunkIds: 'named'
  }
});

const createMainConfig = () => ({
  entry: {
    main: path.join(__dirname, 'main.ts'),
    'sync-worker': path.join(__dirname, 'services/sync/worker.ts')
  },
  output: {
    path: outputPath,
    filename: '[name].js'
  },
  context: __dirname,
  target: 'electron-main',
  module: {
    rules: [
      esbuildRule(tsconfigMain, {}),
      {
        test: /\.(png|ico|html)$/,
        loader: 'file-loader',
        options: { name: '[name].[ext]' }
      },
      { test: /\.raw\.js$/, loader: 'raw-loader' }
    ]
  },
  node: {
    __dirname: false,
    __filename: false
  },
  plugins: [createDefinePlugin()],
  resolve: {
    extensions: ['.ts', '.js']
  },
  experiments: { cacheUnaffected: true },
  optimization: {
    moduleIds: 'named',
    chunkIds: 'named'
  }
});

const createRendererConfig = () => ({
  entry: {
    chat: [path.join(__dirname, 'chat.ts'), path.join(__dirname, 'index.html')],
    window: [
      path.join(__dirname, 'window.ts'),
      path.join(__dirname, 'window.html'),
      trayIcon
    ],
    changelog: [
      path.join(__dirname, 'changelog.ts'),
      path.join(__dirname, 'changelog.html'),
      trayIcon
    ],
    exporter: [
      path.join(__dirname, 'exporter.ts'),
      path.join(__dirname, 'exporter.html'),
      trayIcon
    ],
    about: [
      path.join(__dirname, 'about.ts'),
      path.join(__dirname, 'about.html'),
      trayIcon
    ]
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
      { test: /\.eot(\?v=\d+\.\d+\.\d+)?$/, loader: 'file-loader' },
      { test: /\.(woff2?)$/, loader: 'file-loader' },
      { test: /\.ttf(\?v=\d+\.\d+\.\d+)?$/, loader: 'file-loader' },
      { test: /\.svg(\?v=\d+\.\d+\.\d+)?$/, loader: 'file-loader' },
      {
        test: /\.(wav|mp3|ogg)$/,
        exclude: /sound-themes/,
        loader: 'file-loader',
        options: { name: 'sounds/[name].[ext]' }
      },
      {
        test: /\.(png|ico|html)$/,
        loader: 'file-loader',
        options: { name: '[name].[ext]' }
      },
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
      { test: /\.raw\.js$/, loader: 'raw-loader' }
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
        copyDir('chat', 'sound-themes'),
        {
          from: path.resolve(__dirname, '..', 'CHANGELOG.md'),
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
    extensions: ['.ts', '.js', '.vue', '.css']
  },
  experiments: { cacheUnaffected: true },
  optimization: {
    splitChunks: { chunks: 'all', minChunks: 2, name: 'common' },
    moduleIds: 'named',
    chunkIds: 'named'
  }
});

module.exports = function (mode) {
  const storeWorkerEndpointConfig = createStoreWorkerConfig();
  const mainConfig = createMainConfig();
  const rendererConfig = createRendererConfig();

  const themesDir = path.join(__dirname, '../scss/themes/chat');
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
  rendererConfig.plugins.push(
    new ForkTsCheckerWebpackPlugin({
      async: mode === 'watch',
      typescript: {
        configFile: tsconfigRenderer
      }
    })
  );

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
    // ^ no version/commit here, DefinePlugin already rebuilds what reads them
    cfg.cache = {
      type: 'filesystem',
      name: `${name}-${mode}`,
      buildDependencies: {
        config: [...sharedBuildDeps, tsconfig]
      }
    };
    if (isProduction) {
      cfg.devtool = false;
      cfg.optimization.minimizer = [esbuildMinifier];
    } else {
      cfg.devtool = 'eval-source-map';
      cfg.output.pathinfo = false;
    }
  }
  if (isProduction) {
    rendererConfig.optimization.minimizer.push(new CssMinimizerPlugin());
  }

  return [storeWorkerEndpointConfig, mainConfig, rendererConfig];
};
