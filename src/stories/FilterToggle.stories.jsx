
import FilterToggle from '../components/molecules/FilterToggle';


export default {
  title: 'Components/molecules/FilterToggle',
  component: FilterToggle,
  parameters: {
    docs: {
      description: {
        component: 'Un bouton bascule pour filtrer entre "ACIER" et "AUTRE". Fonctionne uniquement avec un état interne.'
      }
    }
  },
  argTypes: {},
};

const Template = (args) => <FilterToggle {...args} />;

export const Default = Template.bind({});
Default.storyName = 'Default';
