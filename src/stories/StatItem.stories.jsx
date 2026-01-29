
import StatItem from '../components/atoms/StatItem';

export default {
  title: 'Components/atoms/StatItem',
  component: StatItem,
  parameters: {
    docs: {
      description: {
        component: 'Affiche un libellé et une valeur de statistique.'
      }
    }
  },
  argTypes: {
    label: { control: 'text', description: 'Label for the stat' },
    value: { control: 'number', description: 'Value for the stat' }
  }
};

const Template = (args) => <StatItem {...args} />;

export const Acier = Template.bind({});
Acier.args = { label: 'ACIER', value: 42 };
Acier.storyName = 'Acier';
Acier.parameters = {
  docs: {
    storyDescription: 'StatItem pour ACIER.'
  }
};

export const Autre = Template.bind({});
Autre.args = { label: 'AUTRE', value: 17 };
Autre.storyName = 'Autre';

