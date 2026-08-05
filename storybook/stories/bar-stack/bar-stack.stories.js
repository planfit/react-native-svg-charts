import React from 'react'

import Standard from './standard'
import Horizontal from './horizontal'
import WithOnPress from './with-on-press'
import Grouped from './grouped'
import HorizontalGrouped from './horizontal-grouped'

export default {
    title: 'BarStack',
}

export const StandardStory = {
    name: 'Standard',
    render: () => <Standard />,
}

export const HorizontalStory = {
    name: 'Horizontal',
    render: () => <Horizontal />,
}

export const OnPress = {
    name: 'With onPress',
    render: () => <WithOnPress />,
}

export const GroupedStory = {
    name: 'Grouped',
    render: () => <Grouped />,
}

export const HorizontalGroupedStory = {
    name: 'Horizontal - grouped',
    render: () => <HorizontalGrouped />,
}
