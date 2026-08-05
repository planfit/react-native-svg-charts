import React from 'react'

import Standard from './standard'
import Partial from './partial'
import WithGradient from './with-gradient'
import Grouped from './grouped'

export default {
    title: 'LineChart',
}

export const StandardStory = {
    name: 'Standard',
    render: () => <Standard />,
}

export const PartialStory = {
    name: 'Partial',
    render: () => <Partial />,
}

export const Gradient = {
    name: 'With gradient',
    render: () => <WithGradient />,
}

export const GroupedStory = {
    name: 'Grouped',
    render: () => <Grouped />,
}
