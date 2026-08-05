import React from 'react'

import Regular from './standard'
import WithTimeScale from './with-time-scale'
import WithGradient from './with-gradient'
import WithYAxis from './with-y-axis'

export default {
    title: 'StackedAreaChart',
}

export const Standard = {
    name: 'Standard',
    render: () => <Regular />,
}

export const TimeScale = {
    name: 'With time scale',
    render: () => <WithTimeScale />,
}

export const YAxis = {
    name: 'With y axis',
    render: () => <WithYAxis />,
}

export const Gradient = {
    name: 'With gradient',
    render: () => <WithGradient />,
}
