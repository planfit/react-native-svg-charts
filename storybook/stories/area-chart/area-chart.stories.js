import React from 'react'

import Regular from './standard'
import Partial from './partial'
import WithGradient from './with-gradient'
import WithDifferentBase from './with-differen-base'

export default {
    title: 'AreaChart',
}

export const Standard = {
    name: 'Standard',
    render: () => <Regular />,
}

export const PartialData = {
    name: 'Partial',
    render: () => <Partial />,
}

export const Gradient = {
    name: 'With gradient',
    render: () => <WithGradient />,
}

export const DifferentBase = {
    name: 'With different base',
    render: () => <WithDifferentBase />,
}
