export const serviceTopics = {
  automation: [
    {
      id: 'n8n-workflow-automation', title: 'n8n workflow automation',
      description: 'Connect repetitive tasks across your business applications with n8n. For example, a new inquiry can create a CRM record, notify the right team and queue a follow-up. We map the current process with you, identify manual handoffs and define what should happen when a step fails.',
      scope: 'A useful starting point is one workflow with a clear trigger, expected outcome and owner. The scope can include integrations, approval steps, testing and handover documentation.',
    },
    {
      id: 'mcp-integrations', title: 'MCP integrations',
      description: 'Model Context Protocol (MCP) connects AI assistants with tools and information through a common interface. A product team might use an integration to let an assistant retrieve product documentation or look up a support ticket during a conversation.',
      scope: 'We discuss which tools and data the assistant needs, how results should be presented and where a person should review an action. A first integration can be scoped around one assistant and one business system.',
    },
  ],
  cloud: [
    {
      id: 'kubernetes-migration', title: 'Kubernetes migration',
      description: 'Moving an application to Kubernetes affects how it is packaged, deployed and operated. We help teams evaluate whether a migration fits their workload, including application dependencies, persistent data, expected traffic and the people who will support it.',
      scope: 'A migration plan can start with a representative service, define acceptance checks and map the release and rollback approach. The rollout can then proceed in stages with documentation for the team taking ownership.',
    },
  ],
}

