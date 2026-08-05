import React from 'react'

import Standard from './standard'
import WithCenteredText from './with-center-text'
import Gauge from './gauge'

export default {
    title: 'ProgressCircle',
}

export const StandardStory = {
    name: 'Standard',
    render: () => <Standard />,
}

export const GaugeStory = {
    name: 'Gauge',
    render: () => <Gauge />,
}

export const CenteredText = {
    name: 'With centered text',
    render: () => <WithCenteredText />,
}
