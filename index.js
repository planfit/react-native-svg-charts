// react-native-gesture-handler must be imported before anything else
import 'react-native-gesture-handler'

import { AppRegistry } from 'react-native'
import StorybookUIRoot from './.rnstorybook'

// The showcase app *is* Storybook now — the on-device UI replaces the old
// browser-driven UI that used to run on localhost:7008.
AppRegistry.registerComponent('react-native-svg-charts', () => StorybookUIRoot)
