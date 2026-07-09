import { useState, useEffect, useMemo } from 'react';
import { SoftwareTemplate } from '../types/template';

const INITIAL_TEMPLATES: SoftwareTemplate[] = [
  {
    id: '1',
    name: 'Quarkus Backend',
    description: 'A cloud-native Java backend using Quarkus and PostgreSQL.',
    created: '2024-01-15',
    owner: 'development-team',
    lastUpdated: '2024-11-20',
    origin: 'GitHub',
  },
  {
    id: '2',
    name: 'React App',
    description: 'A frontend single page application starter using React 18 and PatternFly 6.',
    created: '2024-02-10',
    owner: 'ux-design',
    lastUpdated: '2024-11-21',
    origin: 'GitHub',
  },
  {
    id: '3',
    name: 'Spring Boot Service',
    description: 'Microservice template built on Spring Boot with built-in telemetry.',
    created: '2023-11-05',
    owner: 'platform-eng',
    lastUpdated: '2024-10-14',
    origin: 'GitLab',
  },
  {
    id: '4',
    name: 'Next.js Frontend',
    description: 'SEO optimized modern frontend framework with SSR capabilities.',
    created: '2024-05-22',
    owner: 'marketing-tech',
    lastUpdated: '2024-11-01',
    origin: 'GitHub',
  },
  {
    id: '5',
    name: 'Go REST API',
    description: 'High-performance API template leveraging gin-gonic and clean architecture.',
    created: '2024-03-30',
    owner: 'core-backend',
    lastUpdated: '2024-11-18',
    origin: 'GitHub',
  },
  {
    id: '6',
    name: 'Python Flask Daemon',
    description: 'Background daemon worker template with Celery and Redis.',
    created: '2024-04-12',
    owner: 'data-engineering',
    lastUpdated: '2024-11-10',
    origin: 'GitLab',
  },
  {
    id: '7',
    name: 'NodeJS Express API',
    description: 'Minimal NodeJS API with Express, TypeScript, and Jest.',
    created: '2023-09-18',
    owner: 'development-team',
    lastUpdated: '2024-08-25',
    origin: 'GitHub',
  },
  {
    id: '8',
    name: 'Angular Enterprise Admin',
    description: 'Enterprise dashboard scaffolded with Angular and PatternFly elements.',
    created: '2024-06-01',
    owner: 'ux-design',
    lastUpdated: '2024-10-30',
    origin: 'GitHub',
  },
  {
    id: '9',
    name: 'Rust WebAssembly Module',
    description: 'Rust library compiled to WebAssembly for performance-critical tasks.',
    created: '2024-07-15',
    owner: 'platform-eng',
    lastUpdated: '2024-11-02',
    origin: 'GitHub',
  },
  {
    id: '10',
    name: 'FastAPI Python Service',
    description: 'Modern, fast (high-performance) web framework for building APIs with Python 3.8+.',
    created: '2024-08-10',
    owner: 'data-engineering',
    lastUpdated: '2024-11-15',
    origin: 'GitLab',
  },
  {
    id: '11',
    name: 'Vue Vite Scaffold',
    description: 'Lightweight Vue 3 development environment powered by Vite.',
    created: '2024-02-28',
    owner: 'marketing-tech',
    lastUpdated: '2024-11-05',
    origin: 'GitHub',
  },
  {
    id: '12',
    name: 'Dotnet Core Web API',
    description: 'Robust API template using .NET Core 8.0 and SQL Server integration.',
    created: '2024-01-20',
    owner: 'platform-eng',
    lastUpdated: '2024-11-12',
    origin: 'GitLab',
  }
];

export function useTemplates() {
  const [templates, setTemplates] = useState<SoftwareTemplate[]>(INITIAL_TEMPLATES);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);

  // Search logic
  const filteredTemplates = useMemo(() => {
    return templates.filter((t) =>
      t.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [templates, searchQuery]);

  // Reset pagination when search query changes
  useEffect(() => {
    setPage(1);
  }, [searchQuery]);

  // Pagination logic
  const paginatedTemplates = useMemo(() => {
    const startIndex = (page - 1) * perPage;
    return filteredTemplates.slice(startIndex, startIndex + perPage);
  }, [filteredTemplates, page, perPage]);

  const isEmpty = templates.length === 0;

  const unregisterTemplate = (id: string) => {
    setTemplates((prev) => prev.filter((t) => t.id !== id));
  };

  const registerTemplate = () => {
    // Generate a mock new template or reset to initial
    if (templates.length === 0) {
      setTemplates(INITIAL_TEMPLATES);
    } else {
      const nextId = (Math.max(...templates.map((t) => parseInt(t.id, 10))) + 1).toString();
      const newTemplate: SoftwareTemplate = {
        id: nextId,
        name: `New Custom Template ${nextId}`,
        description: 'A dynamically registered software template for scaffolding.',
        created: new Date().toISOString().split('T')[0],
        owner: 'admin',
        lastUpdated: new Date().toISOString().split('T')[0],
        origin: 'GitHub',
      };
      setTemplates((prev) => [newTemplate, ...prev]);
    }
  };

  const resetTemplates = () => {
    setIsLoading(true);
    setTimeout(() => {
      setTemplates(INITIAL_TEMPLATES);
      setIsLoading(false);
    }, 800);
  };

  const simulateLoading = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
    }, 800);
  };

  const forceEmptyState = () => {
    setTemplates([]);
  };

  return {
    templates: paginatedTemplates,
    allFilteredTemplates: filteredTemplates,
    totalCount: filteredTemplates.length,
    isLoading,
    isEmpty,
    searchQuery,
    setSearchQuery,
    page,
    setPage,
    perPage,
    setPerPage,
    unregisterTemplate,
    registerTemplate,
    resetTemplates,
    simulateLoading,
    forceEmptyState,
  };
}
