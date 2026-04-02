import type { Meta, StoryObj } from '@storybook/html-vite';

import type { ButtonIntent, ButtonState } from './Button';
import { createButton } from './Button';

const states: ButtonState[] = ['default', 'hover', 'pressed', 'focused', 'disabled'];

const renderColumn = (intent: ButtonIntent) => {
  const col = document.createElement('div');
  col.style.display = 'grid';
  col.style.gap = '12px';

  const title = document.createElement('div');
  title.textContent = intent[0].toUpperCase() + intent.slice(1);
  title.style.fontWeight = '600';
  title.style.marginBottom = '4px';
  col.appendChild(title);

  const grid = document.createElement('div');
  grid.style.display = 'grid';
  grid.style.gap = '10px';
  grid.style.gridTemplateColumns = '1fr';

  for (const state of states) {
    const btn = createButton({
      intent,
      state,
      label: `${intent[0].toUpperCase() + intent.slice(1)}: ${state}`,
    });
    grid.appendChild(btn);
  }

  col.appendChild(grid);
  return col;
};

const meta = {
  title: 'Components/Button',
  tags: ['autodocs'],
  render: () => {
    const wrap = document.createElement('div');
    wrap.style.display = 'grid';
    wrap.style.gridTemplateColumns = 'repeat(2, minmax(0, 1fr))';
    wrap.style.gap = '24px';
    wrap.style.alignItems = 'start';

    wrap.appendChild(renderColumn('primary'));
    wrap.appendChild(renderColumn('secondary'));

    return wrap;
  },
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const AllStates: Story = {};

