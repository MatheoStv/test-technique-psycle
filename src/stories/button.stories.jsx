
import Button from '../components/atoms/Button';

export default {
  title: 'Components/atoms/Button',
  component: Button,
  parameters: {
    docs: {
      description: {
        component: 'Un composant bouton de base.'
      }
    }
  },
  argTypes: {
    children: { control: 'text', description: 'Button label' },
    onClick: { action: 'clicked', description: 'Click handler' }
  }
};

const Template = (args) => <Button {...args}>{args.children}</Button>;

export const Primary = Template.bind({});
Primary.args = { children: 'Primary' };
Primary.storyName = 'Primary';
Primary.parameters = {
  docs: {
    storyDescription: 'Bouton principal.'
  }
};

export const Secondary = Template.bind({});
Secondary.args = { children: 'Secondary' };
Secondary.storyName = 'Secondary';
