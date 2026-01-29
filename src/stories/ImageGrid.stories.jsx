
import ImageGrid from '../components/ImageGrid';
import fondImg from '../ressources/Fond.png';

export default {
  title: 'Components/ImageGrid',
  component: ImageGrid,
  parameters: {
    docs: {
      description: {
        component: 'Affiche une grille de cartes d\'analyse.'
      }
    }
  },
  argTypes: {
    data: { control: 'object', description: 'Array of analysis items' }
  }
};

const Template = (args) => <ImageGrid {...args} />;

export const Default = Template.bind({});
Default.args = {
  data: [
    { id: 1, label: 'ACIER', date: '2026-01-28', imageUrl: fondImg },
    { id: 2, label: 'AUTRE', date: '2026-01-27', imageUrl: fondImg }
  ]
};
Default.storyName = 'Default';
