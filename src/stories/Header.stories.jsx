
import Header from '../components/organisms/Header';

export default {
  title: 'Components/organisms/Header',
  component: Header,
  parameters: {
    docs: {
      description: {
        component: 'En-tête avec fil d\'Ariane et minuterie.'
      }
    }
  },
  argTypes: {
    id: { control: 'number', description: 'ID for breadcrumb' }
  }
};

const Template = (args) => <Header {...args} />;

export const Default = Template.bind({});
Default.args = { id: 1 };
Default.storyName = 'Default';
Default.parameters = {
  docs: {
    storyDescription: 'En-tête avec id 1.'
  }
};
