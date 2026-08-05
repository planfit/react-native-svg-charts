import React from 'react'

import Standard from './standard'
import WithCenteredText from './with-center-text'
import WithLabels from './with-labels'

export default {
    title: 'PieChart',
}

export const StandardStory = {
    name: 'Standard',
    render: () => <Standard />,
}

export const CenteredText = {
    name: 'With centered text',
    render: () => <WithCenteredText />,
}

export const Labels = {
    name: 'With labels',
    render: () => <WithLabels />,
}
