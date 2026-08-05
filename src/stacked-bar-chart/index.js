import React from 'react'
import StackedBarChart from './stacked-bar-chart'
import StackedBarChartGrouped from './stacked-bar-grouped'

const StackedBarChartGate = (props) => {
    const { data } = props

    if (data[0] && Object.prototype.hasOwnProperty.call(data[0], 'data')) {
        return <StackedBarChartGrouped {...props} />
    }

    return <StackedBarChart {...props} />
}

export default StackedBarChartGate
