import React from 'react'

import Grid from './custom-grid'
import Decorator1 from './decorator-1'
import Decorator2 from './decorator-2'

export default {
    title: 'Decorators',
}

export const CustomGrid = {
    name: 'Custom grid',
    render: () => <Grid />,
}

export const First = {
    name: '1',
    render: () => <Decorator1 />,
}

export const Second = {
    name: '2',
    render: () => <Decorator2 />,
}
