const config = {
  framework: '@storybook/html-vite',
  core: {
    builder: '@storybook/builder-vite',
  },
  stories: ['../src/**/*.stories.@(js|jsx|ts|tsx|mdx)'],
};

export default config;

