export const DIAGRAM_TYPES = [
  {
    id: 'business',
    label: 'Business Design',
    shortLabel: 'Business',
    description: 'Business process flows, BPMN-style diagrams, and value stream maps',
    mermaidType: 'flowchart',
    syntax: 'Mermaid flowchart/graph',
    color: 'text-violet-400',
    example: `flowchart TD
    Customer([Customer]) --> Order[Place Order]
    Order --> |Process| Validate{Validate}
    Validate --> |Valid| Fulfill[Fulfill Order]
    Validate --> |Invalid| Reject[Reject & Notify]
    Fulfill --> Ship[Ship Product]
    Ship --> Customer`,
  },
  {
    id: 'c4-context',
    label: 'C4 Context',
    shortLabel: 'C4 Context',
    description: 'System context diagram — shows your system and its relationships with users and external systems',
    mermaidType: 'C4Context',
    syntax: 'Mermaid C4Context',
    color: 'text-sky-400',
    example: `C4Context
    title System Context — Payment Platform
    Person(customer, "Customer", "Makes payments")
    System(paymentSystem, "Payment Platform", "Processes transactions")
    System_Ext(bank, "Banking API", "External bank")
    Rel(customer, paymentSystem, "Uses")
    Rel(paymentSystem, bank, "Processes via")`,
  },
  {
    id: 'c4-container',
    label: 'C4 Container',
    shortLabel: 'C4 Container',
    description: 'Container diagram — shows major technical building blocks (apps, databases, microservices)',
    mermaidType: 'C4Container',
    syntax: 'Mermaid C4Container',
    color: 'text-blue-400',
    example: `C4Container
    title Container Diagram — Payment Platform
    Person(customer, "Customer")
    Container(webApp, "Web Application", "React", "UI")
    Container(api, "API Gateway", "Node.js", "REST API")
    ContainerDb(db, "Database", "PostgreSQL", "Stores data")
    Rel(customer, webApp, "Uses", "HTTPS")
    Rel(webApp, api, "Calls", "REST")
    Rel(api, db, "Reads/Writes", "SQL")`,
  },
  {
    id: 'c4-component',
    label: 'C4 Component',
    shortLabel: 'C4 Component',
    description: 'Component diagram — shows internal components of a container',
    mermaidType: 'C4Component',
    syntax: 'Mermaid C4Component',
    color: 'text-indigo-400',
    example: `C4Component
    title Component Diagram — API Service
    Container(api, "API Service", "Node.js")
    Component(auth, "Auth Controller", "Express", "Handles auth")
    Component(payment, "Payment Controller", "Express", "Handles payments")
    Component(db, "DB Repository", "Sequelize", "Data access")
    Rel(auth, db, "Uses")
    Rel(payment, db, "Uses")`,
  },
  {
    id: 'sequence',
    label: 'Sequence',
    shortLabel: 'Sequence',
    description: 'Sequence / interaction diagrams showing message flows between components',
    mermaidType: 'sequenceDiagram',
    syntax: 'Mermaid sequenceDiagram',
    color: 'text-emerald-400',
    example: `sequenceDiagram
    participant U as User
    participant API as API Gateway
    participant Auth as Auth Service
    participant DB as Database
    U->>API: POST /login
    API->>Auth: Validate credentials
    Auth->>DB: Query user
    DB-->>Auth: User record
    Auth-->>API: JWT token
    API-->>U: 200 OK + token`,
  },
  {
    id: 'drawio',
    label: 'Draw.io',
    shortLabel: 'Draw.io',
    description: 'Generate Draw.io compatible XML diagram definitions',
    mermaidType: null,
    syntax: 'Draw.io XML',
    color: 'text-orange-400',
    example: `<?xml version="1.0" encoding="UTF-8"?>
<mxfile><diagram name="Architecture">
  <mxGraphModel>
    <root>
      <mxCell id="0"/><mxCell id="1" parent="0"/>
      <mxCell id="2" value="Service A" style="rounded=1;" vertex="1" parent="1">
        <mxGeometry x="100" y="100" width="120" height="60" as="geometry"/>
      </mxCell>
    </root>
  </mxGraphModel>
</diagram></mxfile>`,
  },
]

export const ACCEPTED_FILE_TYPES = {
  '.mmd': 'Mermaid',
  '.md': 'Mermaid (in markdown)',
  '.puml': 'PlantUML',
  '.plantuml': 'PlantUML',
  '.drawio': 'Draw.io',
  '.xml': 'Draw.io / XML',
  '.json': 'JSON diagram',
}