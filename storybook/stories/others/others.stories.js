import React from 'react'

import YMinMax from './y-min-max'
import XMinMax from './x-min-max'
import LayeredChart from './layered-charts'

export default {
    title: 'Others',
}

export const YMinMaxStory = {
    name: 'YMinMax',
    render: () => <YMinMax />,
}

export const XMinMaxStory = {
    name: 'XMinMax',
    render: () => <XMinMax />,
}

export const LayeredChartStory = {
    name: 'Layered chart',
    render: () => <LayeredChart />,
}
