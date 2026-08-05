import React from 'react'

import ScaleLinear from './scale-linear'
import ScaleTime from './scale-time'
import ScaleBand from './scale-band'
import WithComplexData from './data-object'

export default {
    title: 'XAxis',
}

export const Linear = {
    name: 'Scale linear',
    render: () => <ScaleLinear />,
}

export const Time = {
    name: 'Scale time',
    render: () => <ScaleTime />,
}

export const Band = {
    name: 'Scale band',
    render: () => <ScaleBand />,
}

export const ComplexData = {
    name: 'With complex data',
    render: () => <WithComplexData />,
}
