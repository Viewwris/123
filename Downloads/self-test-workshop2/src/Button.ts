import './button.css';

export type ButtonIntent = 'primary' | 'secondary';
export type ButtonState = 'default' | 'hover' | 'pressed' | 'focused' | 'disabled';

export interface ButtonProps {
  intent: ButtonIntent;
  state: ButtonState;
  label?: string;
}

export function createButton({ intent, state, label }: ButtonProps): HTMLButtonElement {
  const btn = document.createElement('button');
  btn.type = 'button';

  const effectiveLabel =
    label ??
    (intent === 'primary' ? 'Primary' : 'Secondary') +
      (state === 'default' ? '' : ` (${state})`);

  btn.innerText = effectiveLabel;

  btn.dataset.intent = intent;
  btn.dataset.state = state;

  if (state === 'disabled') btn.disabled = true;

  btn.className = 'storybook-button';
  return btn;
}

