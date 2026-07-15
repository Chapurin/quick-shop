const { getDefaultConfig } = require('expo/metro-config')
const path = require('path')

const config = getDefaultConfig(__dirname)

config.resolver.alias = {
  '@shared': path.resolve(__dirname, 'src/shared'),
  '@entities': path.resolve(__dirname, 'src/entities'),
  '@features': path.resolve(__dirname, 'src/features'),
  '@widgets': path.resolve(__dirname, 'src/widgets'),
  '@screens': path.resolve(__dirname, 'src/screens'),
  '@app': path.resolve(__dirname, 'src/app'),
}

module.exports = config
