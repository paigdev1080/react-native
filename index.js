import 'react-native-gesture-handler'
import 'config/global'

import { AppRegistry } from 'react-native'
import { stream } from 'node-libs-browser'

import App from './app/App'
import { name as appName } from './app.json'

AppRegistry.registerComponent(appName, () => App)
