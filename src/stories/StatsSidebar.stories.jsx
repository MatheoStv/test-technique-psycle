
import StatsSidebar from '../components/organisms/StatsSidebar';

export default {
  title: 'Components/organisms/StatsSidebar',
  component: StatsSidebar,
  parameters: {
    docs: {
      description: {
        component: 'Barre latérale affichant les statistiques et l\'historique.'
      }
    }
  },
  argTypes: {
    activeId: { control: 'number', description: 'Currently active history id' },
    stats: { control: 'object', description: 'Stats object' },
    history: { control: 'object', description: 'Array of history items' },
    onSelect: { action: 'selected', description: 'Select handler' }
  }
};

const Template = (args) => <StatsSidebar {...args} />;

export const Default = Template.bind({});
Default.args = {
  activeId: 1,
  stats: { acier: 42, autre: 17 },
  history: [
    { id: 1, percent: 75, date: '2026-01-28' },
    { id: 2, percent: 60, date: '2026-01-27' },
  ]
};
Default.storyName = 'Default';
Default.parameters = {
  docs: {
    storyDescription: 'StatsSidebar avec deux entrées d\'historique.'
  }
};
