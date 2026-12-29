/*
 * @agents /ticket/:taskId: the one detail of a request, for every type (app-community#1774), opened from
 * the requests screen, a push notification or the old CrmConversation route. The host module may add the
 * sections of a request type with `sections` (ui-crm: proposals, contracts and marketing events).
 */
import React from 'react';
import {useRoute} from '@react-navigation/native';
import TicketWorkspace from './TicketWorkspace';

const {idOf} = require('../mcp/mcpChatUtils');

/** @param sections (task) => node, shown below the conversation */
export default function TicketConversationPage({sections = null}) {
  const route = useRoute();
  // Old links (CrmConversation) pass the whole opportunity.
  const taskId = Number(route?.params?.taskId || 0) || idOf(route?.params?.opportunity) || 0;
  return <TicketWorkspace taskId={taskId} extra={sections} />;
}
