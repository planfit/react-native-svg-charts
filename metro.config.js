const path = require('path')
const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config')
const { withStorybook } = require('@storybook/react-native/metro/withStorybook')

/**
 * Metro configuration
 * https://reactnative.dev/docs/metro
 */
const config = mergeConfig(getDefaultConfig(__dirname), {
    resolver: {
        // the stories import the library by its published name, so point that
        // back at this project (resolves through the "react-native" field -> src/index.js)
        extraNodeModules: {
            'react-native-svg-charts': __dirname,
        },
    },
})

module.exports = withStorybook(config, {
    configPath: path.resolve(__dirname, './.rnstorybook'),
    // this project is plain JavaScript, so generate storybook.requires.js instead of .ts
    useJs: true,
})
