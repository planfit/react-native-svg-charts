import React from 'react'

import Standard from './standard'
import Horizontal from './horizontal'
import Grouped from './grouped'
import GroupedHorizontal from './horizontal-grouped'
import WithGradient from './with-gradient'
import WithYMinMax from './with-y-min-max'
import WithOnPress from './with-on-press'

export default {
    title: 'BarChart',
}

export const StandardStory = {
    name: 'Standard',
    render: () => <Standard />,
}

export const GroupedStory = {
    name: 'Grouped',
    render: () => <Grouped />,
}

export const HorizontalStory = {
    name: 'Horizontal',
    render: () => <Horizontal />,
}

export const HorizontalGrouped = {
    name: 'Horizontal - grouped',
    render: () => <GroupedHorizontal />,
}

export const OnPress = {
    name: 'With onPress',
    render: () => <WithOnPress />,
}

export const Gradient = {
    name: 'With gradient',
    render: () => <WithGradient />,
}

export const YMinMax = {
    name: 'With ymin/max',
    render: () => <WithYMinMax />,
}
