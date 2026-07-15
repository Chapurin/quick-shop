module.exports = function (api) {
  api.cache(true)
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      [
        'react-native-unistyles/plugin',
        {
          root: 'src',
        },
      ],
      [
        'module-resolver',
        {
          root: ['./src'],
          alias: {
            '@shared': './src/shared',
            '@entities': './src/entities',
            '@features': './src/features',
            '@widgets': './src/widgets',
            '@screens': './src/screens',
            '@app': './src/app',
          },
        },
      ],
    ],
  }
}
