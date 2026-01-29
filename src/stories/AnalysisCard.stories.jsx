
import AnalysisCard from '../components/molecules/AnalysisCard';
import fondImg from '../ressources/Fond.png';

export default {
  title: 'Molecules/AnalysisCard',
  component: AnalysisCard,
  parameters: {
    docs: {
      description: {
        component: 'Affiche une carte d\'analyse avec une image, un libellé et une date.'
      }
    }
  },
  argTypes: {
    label: { control: 'text', description: 'Label for the card' },
    date: { control: 'text', description: 'Date string or timestamp' },
    imageUrl: { control: 'text', description: 'Image URL' }
  }
};

const Template = (args) => <AnalysisCard {...args} />;

export const Default = Template.bind({});
Default.args = {
  label: 'ACIER, AUTRE, CUIVRE',
  date: '25/05/2022 9:32:02.108',
  imageUrl: fondImg,
};
Default.storyName = 'Default';
Default.parameters = {
  docs: {
    storyDescription: 'Carte d\'analyse.'
  }
};
