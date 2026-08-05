module.exports = {
    presets: ['module:@react-native/babel-preset'],
    // required by react-native-reanimated v4 (a peer of @storybook/react-native v10);
    // must stay last in the plugin list
    plugins: ['react-native-worklets/plugin'],
}
