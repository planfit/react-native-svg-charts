import React from 'react'
import ShowcaseCard from '../storybook/stories/showcase-card'

const preview = {
    // every story used to wrap itself in <ShowcaseCard> via storiesOf().addDecorator(),
    // so apply it once globally instead
    decorators: [
        (Story) => (
            <ShowcaseCard>
                <Story />
            </ShowcaseCard>
        ),
    ],
    parameters: {
        controls: {
            matchers: {
                color: /(background|color)$/i,
                date: /Date$/,
            },
        },
    },
}

export default preview
