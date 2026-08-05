import React from 'react'
import * as scale from 'd3-scale'
import * as shape from 'd3-shape'
import * as array from 'd3-array'
import { act, create } from 'react-test-renderer'

import {
    AreaChart,
    BarChart,
    LineChart,
    PieChart,
    ProgressCircle,
    StackedAreaChart,
    StackedBarChart,
    XAxis,
    YAxis,
    Grid,
} from '../src'

const numbers = [50, 10, 40, 95, -4, -24, 85, 91, 35, 53, -53, 24, 50, -20, -80]

const stackData = [
    { month: new Date(2015, 0, 1), apples: 3840, bananas: 1920, cherries: 960, dates: 400 },
    { month: new Date(2015, 1, 1), apples: 1600, bananas: 1440, cherries: 960, dates: 400 },
    { month: new Date(2015, 2, 1), apples: 640, bananas: 960, cherries: 3640, dates: 400 },
    { month: new Date(2015, 3, 1), apples: 3320, bananas: 480, cherries: 640, dates: 400 },
]
const keys = ['apples', 'bananas', 'cherries', 'dates']
const colors = ['#8800cc', '#aa00ff', '#cc66ff', '#eeccff']

// force layout so the internal `width`/`height` state leaves 0 and the d3 scales are exercised
const layout = (tree) => {
    const views = tree.root.findAll((node) => typeof node.props.onLayout === 'function', { deep: true })
    expect(views.length).toBeGreaterThan(0)
    views.forEach((view) => {
        view.props.onLayout({ nativeEvent: { layout: { width: 300, height: 200, x: 0, y: 0 } } })
    })
}

const mount = (element) => {
    let tree
    act(() => {
        tree = create(element)
    })
    act(() => {
        layout(tree)
    })
    const json = tree.toJSON()
    act(() => {
        tree.unmount()
    })
    return json
}

describe('d3 v3 migration smoke test', () => {
    it('resolves the d3 APIs the library relies on', () => {
        expect(typeof array.extent).toBe('function')
        expect(typeof array.merge).toBe('function')
        expect(typeof array.ticks).toBe('function')
        expect(typeof scale.scaleLinear).toBe('function')
        expect(typeof scale.scaleBand).toBe('function')
        expect(typeof scale.scaleTime).toBe('function')
        expect(typeof shape.stack).toBe('function')
        expect(shape.stackOrderNone).toBeDefined()
        expect(shape.stackOffsetNone).toBeDefined()
        expect(typeof shape.curveLinear).toBe('function')
    })

    it('renders AreaChart', () => {
        expect(mount(<AreaChart style={{ height: 200 }} data={numbers} curve={shape.curveNatural} />)).toBeTruthy()
    })

    it('renders LineChart with Grid', () => {
        expect(
            mount(
                <LineChart style={{ height: 200 }} data={numbers} gridMin={-100} gridMax={100}>
                    <Grid />
                </LineChart>
            )
        ).toBeTruthy()
    })

    it('renders BarChart (vertical + horizontal)', () => {
        expect(mount(<BarChart style={{ height: 200 }} data={numbers} gridMin={0} />)).toBeTruthy()
        expect(mount(<BarChart style={{ height: 200 }} data={numbers} horizontal gridMin={0} />)).toBeTruthy()
    })

    it('renders grouped BarChart', () => {
        expect(
            mount(
                <BarChart
                    style={{ height: 200 }}
                    data={[
                        { data: numbers.map((v) => ({ value: v })), svg: { fill: 'red' } },
                        { data: numbers.map((v) => ({ value: -v })), svg: { fill: 'blue' } },
                    ]}
                    yAccessor={({ item }) => item.value}
                />
            )
        ).toBeTruthy()
    })

    it('renders PieChart and ProgressCircle', () => {
        expect(
            mount(
                <PieChart
                    style={{ height: 200 }}
                    data={[10, 20, 30, 40].map((value, index) => ({
                        value,
                        key: index,
                        svg: { fill: colors[index] },
                    }))}
                />
            )
        ).toBeTruthy()
        expect(mount(<ProgressCircle style={{ height: 200 }} progress={0.7} progressColor={'rgb(134, 65, 244)'} />)).toBeTruthy()
    })

    it('renders StackedAreaChart', () => {
        expect(
            mount(
                <StackedAreaChart
                    style={{ height: 200 }}
                    data={stackData}
                    keys={keys}
                    colors={colors}
                    curve={shape.curveNatural}
                />
            )
        ).toBeTruthy()
    })

    it('renders StackedAreaChart with a time xScale', () => {
        expect(
            mount(
                <StackedAreaChart
                    style={{ height: 200 }}
                    data={stackData}
                    keys={keys}
                    colors={colors}
                    xScale={scale.scaleTime}
                    xAccessor={({ item }) => item.month}
                />
            )
        ).toBeTruthy()
    })

    it('renders StackedBarChart (vertical + horizontal + grouped)', () => {
        expect(
            mount(<StackedBarChart style={{ height: 200 }} data={stackData} keys={keys} colors={colors} />)
        ).toBeTruthy()
        expect(
            mount(<StackedBarChart style={{ height: 200 }} horizontal data={stackData} keys={keys} colors={colors} />)
        ).toBeTruthy()
        // the grouped variant takes one key/color list per group
        expect(
            mount(
                <StackedBarChart
                    style={{ height: 200 }}
                    data={[{ data: stackData }, { data: stackData }]}
                    keys={[
                        ['apples', 'bananas'],
                        ['cherries', 'dates'],
                    ]}
                    colors={[
                        ['#8800cc', '#aa00ff'],
                        ['#dd99ff', '#cc66ff'],
                    ]}
                />
            )
        ).toBeTruthy()
    })

    it('renders XAxis with scaleLinear, scaleBand and scaleTime', () => {
        expect(mount(<XAxis style={{ height: 30 }} data={numbers} formatLabel={(v, i) => i} />)).toBeTruthy()
        expect(
            mount(
                <XAxis
                    style={{ height: 30 }}
                    data={numbers}
                    scale={scale.scaleBand}
                    formatLabel={(value) => value}
                    xAccessor={({ index }) => index}
                />
            )
        ).toBeTruthy()
        expect(
            mount(
                <XAxis
                    style={{ height: 30 }}
                    data={stackData}
                    scale={scale.scaleTime}
                    xAccessor={({ item }) => item.month}
                    numberOfTicks={4}
                    formatLabel={(value) => String(value)}
                />
            )
        ).toBeTruthy()
    })

    it('renders YAxis with scaleLinear and scaleBand', () => {
        expect(mount(<YAxis style={{ width: 40 }} data={numbers} />)).toBeTruthy()
        expect(mount(<YAxis style={{ width: 40 }} data={numbers} scale={scale.scaleBand} />)).toBeTruthy()
    })

    it('produces finite scale output for scaleBand domains built from raw values', () => {
        // d3-scale >= 3 keys band-scale domains through InternMap instead of string coercion
        const values = [14, 80, 100, 55]
        const band = scale.scaleBand().domain(values).range([0, 300]).paddingInner(0.05).paddingOuter(0.05)
        values.forEach((value) => expect(Number.isFinite(band(value))).toBe(true))
        expect(band.bandwidth()).toBeGreaterThan(0)
    })

    it('still builds paths through d3-shape', () => {
        const path = shape
            .area()
            .x((d, i) => i * 10)
            .y0(0)
            .y1((d) => d)(numbers)
        expect(typeof path).toBe('string')
        expect(path.startsWith('M')).toBe(true)
    })
})
