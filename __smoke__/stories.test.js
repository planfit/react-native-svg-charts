import { act, create } from 'react-test-renderer'

// Storybook 10 uses CSF: each file default-exports its meta and named-exports its stories.
// Metro discovers them via require.context; here we require them explicitly so the whole
// example/story graph is exercised by the test run.
const storyModules = {
    'area-chart': require('../storybook/stories/area-chart/area-chart.stories'),
    'area-stack': require('../storybook/stories/area-stack/area-stack.stories'),
    'bar-chart': require('../storybook/stories/bar-chart/bar-chart.stories'),
    'bar-stack': require('../storybook/stories/bar-stack/bar-stack.stories'),
    decorators: require('../storybook/stories/decorators/decorators.stories'),
    'line-chart': require('../storybook/stories/line-chart/line-chart.stories'),
    others: require('../storybook/stories/others/others.stories'),
    'pie-chart': require('../storybook/stories/pie-chart/pie-chart.stories'),
    'progress-circle': require('../storybook/stories/progress-circle/progress-circle.stories'),
    'x-axis': require('../storybook/stories/x-axis/x-axis.stories'),
    'y-axis': require('../storybook/stories/y-axis/y-axis.stories'),
}

const EXPECTED_TITLES = {
    'area-chart': 'AreaChart',
    'area-stack': 'StackedAreaChart',
    'bar-chart': 'BarChart',
    'bar-stack': 'BarStack',
    decorators: 'Decorators',
    'line-chart': 'LineChart',
    others: 'Others',
    'pie-chart': 'PieChart',
    'progress-circle': 'ProgressCircle',
    'x-axis': 'XAxis',
    'y-axis': 'YAxis',
}

const getStories = (mod) =>
    Object.entries(mod).filter(([exportName]) => exportName !== 'default' && exportName !== '__esModule')

const layout = (tree) => {
    tree.root
        .findAll((node) => typeof node.props.onLayout === 'function', { deep: true })
        .forEach((view) => view.props.onLayout({ nativeEvent: { layout: { width: 320, height: 220, x: 0, y: 0 } } }))
}

describe('storybook 10 CSF stories', () => {
    it('covers every story file in the repo', () => {
        // guard against a new *.stories.js being added without a matching entry above
        expect(Object.keys(storyModules).sort()).toEqual(Object.keys(EXPECTED_TITLES).sort())
    })

    Object.entries(storyModules).forEach(([name, mod]) => {
        describe(name, () => {
            it('exports valid CSF meta', () => {
                expect(mod.default).toBeDefined()
                expect(mod.default.title).toBe(EXPECTED_TITLES[name])
                expect(getStories(mod).length).toBeGreaterThan(0)
            })

            getStories(mod).forEach(([exportName, story]) => {
                it(`renders "${story.name || exportName}"`, () => {
                    expect(typeof story.render).toBe('function')

                    let tree
                    act(() => {
                        tree = create(story.render())
                    })
                    act(() => {
                        layout(tree)
                    })
                    expect(tree.toJSON()).toBeTruthy()
                    act(() => {
                        tree.unmount()
                    })
                })
            })
        })
    })
})
