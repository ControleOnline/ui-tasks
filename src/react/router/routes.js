/*
 * @agents Request screens: AI chat, support and the request detail. ui-crm and ui-support take them from here.
 */
import McpPage from '../pages/mcp/McpPage';
import TicketConversationPage from '../pages/tickets/TicketConversationPage';
import {SupportFunnelPage} from '../pages/tickets/TicketFunnelPage';

const tasksRoutes = [
  {
    name: 'McpPage',
    component: McpPage,
    path: 'support',
    options: {
      showCompanyFilter: true,
      showBottomToolBar: true,
      headerShown: true,
      headerBackVisible: true,
      companyFilterMode: 'icon',
      title: 'Solicitações',
    },
  },
  {
    // Requests screen, type support (kanban/list switch, app-community#1774).
    name: 'SupportFunnel',
    component: SupportFunnelPage,
    path: 'ai',
    options: {
      showCompanyFilter: true,
      showBottomToolBar: true,
      headerShown: true,
      headerBackVisible: true,
      companyFilterMode: 'icon',
      title: 'Atendimento de suporte',
    },
  },
  {
    // The one request detail for every type (CrmConversation is an alias): conversation, notes, AI, type sections.
    name: 'TicketConversation',
    component: TicketConversationPage,
    path: 'ticket/:taskId',
    options: {
      showCompanyFilter: true,
      showBottomToolBar: true,
      headerShown: true,
      headerBackVisible: true,
      companyFilterMode: 'icon',
      title: 'Atendimento',
    },
  },
];

export default tasksRoutes;
