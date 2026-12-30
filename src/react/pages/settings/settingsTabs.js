/*
 * @agents Settings tabs owned by this module (AI and attendance). The settings screen adds them to its own tabs.
 */
import AiDefaultSection from './sections/AiDefaultSection';
import AiInstructionsSection from './sections/AiInstructionsSection';
import TicketSettingsSection from './sections/TicketSettingsSection';

const tasksSettingsTabs = [
  {
    key: 'ai',
    label: 'IA',
    icon: 'chat',
    stores: ['configs'],
    Component: AiDefaultSection,
  },
  {
    key: 'ai-instructions',
    label: 'Instruções da IA',
    icon: 'description',
    stores: ['configs'],
    Component: AiInstructionsSection,
  },
  {
    key: 'tickets',
    label: 'Atendimento',
    icon: 'support-agent',
    stores: ['configs'],
    Component: TicketSettingsSection,
  },
];

export default tasksSettingsTabs;
