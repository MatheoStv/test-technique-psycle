
import ProgressBar from '../components/atoms/ProgressBar';

export default {
  title: 'Components/atoms/ProgressBar',
  component: ProgressBar,
  parameters: {
    docs: {
      description: {
        component: 'Affiche une barre de progression avec un pourcentage.'
      }
    }
  },
  argTypes: {
    progress: { control: { type: 'range', min: 0, max: 100 }, description: 'Progress percentage' }
  }
};

const Template = (args) => <ProgressBar {...args} />;

export const Default = Template.bind({});
Default.args = { progress: 50 };
Default.storyName = 'Default';
Default.parameters = {
  docs: {
    storyDescription: 'ProgressBar à 50%.'
  }
};

export const Full = Template.bind({});
Full.args = { progress: 100 };
Full.storyName = 'Full';
Full.parameters = {
  docs: {
    storyDescription: 'ProgressBar à 100%.'
  }
};
