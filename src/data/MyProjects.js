
export const myProjects = [
  {
    id: 1,
    title: "Enterprise Resource Management API",
    subtitle: "Multi-tenant Backend Application",
    status: "Planned",
    description:
      "A backend-focused application designed to manage organizational operations through a secure REST API. The system will demonstrate multi-tenant architecture, authentication, role-based authorization, database management and structured API development.",
    technologies: [
      "C#",
      "ASP.NET Core Web API",
      "Entity Framework Core",
      "SQL Server",
    ],
    features: [
      "JWT Authentication and Authorization",
      "Multi-tenant data isolation",
      "Role-based access control",
      "Filtering, searching and pagination",
      "Validation and exception handling",
      "Unit and integration testing",
    ],
  },
  {
    id: 2,
    title: "Background Job Processing System",
    subtitle: "Asynchronous Processing",
    status: "Planned",
    description:
      "A backend system for scheduling and processing long-running tasks outside the main application request cycle. It will demonstrate background job execution, failure handling, automatic retries and job monitoring.",
    technologies: [
      "C#",
      "ASP.NET Core",
      "Hangfire",
      "SQL Server",
    ],
    features: [
      "Background job scheduling",
      "Recurring and delayed jobs",
      "Retry and failure handling",
      "Job execution tracking",
      "Logging and monitoring",
      "Job history management",
    ],
  },
];
