
import LogDetails from '../components/molecules/LogDetails';

export default {
  title: 'Components/molecules/LogDetails',
  component: LogDetails,
  parameters: {
    docs: {
      description: {
        component: 'Affiche un résumé de l\'apprentissage, une matrice de confusion et des recommandations.'
      }
    }
  },
};

const Template = (args) => <LogDetails {...args} />;

export const Default = Template.bind({});
Default.storyName = 'Default';
Default.parameters = {
  docs: {
    storyDescription: 'Composant LogDetails avec des données statiques.'
  }
};
