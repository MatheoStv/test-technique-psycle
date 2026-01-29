
import HistoryRow from '../components/molecules/HistoryRow';

export default {
  title: 'Components/molecules/HistoryRow',
  component: HistoryRow,
  parameters: {
    docs: {
      description: {
        component: 'Une ligne représentant une entrée d\'historique avec pourcentage, date et état actif.'
      }
    }
  },
  argTypes: {
    id: { control: 'number', description: 'ID of the row' },
    percent: { control: 'number', description: 'Percent value' },
    date: { control: 'text', description: 'Date string' },
    isActive: { control: 'boolean', description: 'Active state' },
    onClick: { action: 'clicked', description: 'Click handler' }
  }
};

const Template = (args) => <HistoryRow {...args} />;

export const Default = Template.bind({});
Default.args = {
  id: 1,
  percent: 75,
  date: '2026-01-28',
  isActive: false,
};
Default.storyName = 'Default';
Default.parameters = {
  docs: {
    storyDescription: 'HistoryRow par défaut.'
  }
};

export const Active = Template.bind({});
Active.args = {
  ...Default.args,
  isActive: true,
};
Active.storyName = 'Active';
