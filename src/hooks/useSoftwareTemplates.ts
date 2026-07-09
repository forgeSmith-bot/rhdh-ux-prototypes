import { useState, useMemo } from 'react'

export interface SoftwareTemplate {
  id: string
  name: string
  created: string
  owner: string
  lastUpdated: string
  origin: string
}

export const mockSoftwareTemplates: SoftwareTemplate[] = [
  {
    id: '1',
    name: 'Spring Boot Backend',
    created: '2026-02-15',
    owner: 'AppDev Team',
    lastUpdated: '2026-02-15 14:32',
    origin: 'GitHub (internal)'
  },
  {
    id: '2',
    name: 'React Frontend App',
    created: '2026-01-10',
    owner: 'UX Core',
    lastUpdated: '2026-02-10 09:15',
    origin: 'GitLab'
  },
  {
    id: '3',
    name: 'Quarkus REST Service',
    created: '2026-02-01',
    owner: 'AppDev Team',
    lastUpdated: '2026-02-12 11:20',
    origin: 'GitHub (internal)'
  },
  {
    id: '4',
    name: 'Python Flask API',
    created: '2025-11-20',
    owner: 'DataScience-Ops',
    lastUpdated: '2026-01-05 16:45',
    origin: 'GitHub (external)'
  },
  {
    id: '5',
    name: 'Node.js Express Microservice',
    created: '2025-12-15',
    owner: 'AppDev Team',
    lastUpdated: '2026-02-14 10:00',
    origin: 'GitHub (internal)'
  },
  {
    id: '6',
    name: 'Go Gin Service',
    created: '2026-01-05',
    owner: 'Platform-Ops',
    lastUpdated: '2026-01-20 08:30',
    origin: 'GitHub (internal)'
  },
  {
    id: '7',
    name: 'Dotnet Web API',
    created: '2025-10-18',
    owner: 'AppDev Team',
    lastUpdated: '2026-01-11 15:00',
    origin: 'Azure DevOps'
  },
  {
    id: '8',
    name: 'Next.js SSR Frontend',
    created: '2026-02-05',
    owner: 'UX Core',
    lastUpdated: '2026-02-05 18:22',
    origin: 'GitLab'
  },
  {
    id: '9',
    name: 'Ansible Playbook Scaffolder',
    created: '2025-08-30',
    owner: 'Security-Ops',
    lastUpdated: '2026-02-02 13:10',
    origin: 'GitHub (internal)'
  },
  {
    id: '10',
    name: 'Terraform Module Scaffolder',
    created: '2025-09-12',
    owner: 'Platform-Ops',
    lastUpdated: '2026-02-11 17:05',
    origin: 'GitHub (internal)'
  },
  {
    id: '11',
    name: 'Vue.js Starter',
    created: '2026-01-25',
    owner: 'UX Core',
    lastUpdated: '2026-01-25 12:00',
    origin: 'GitLab'
  },
  {
    id: '12',
    name: 'Java Quarkus DB Service',
    created: '2026-02-10',
    owner: 'AppDev Team',
    lastUpdated: '2026-02-15 11:15',
    origin: 'GitHub (internal)'
  }
]

export type ViewMode = 'loaded' | 'loading' | 'empty'
export type SortField = 'name' | 'created' | 'owner'
export type SortDirection = 'asc' | 'desc'

export interface UseSoftwareTemplatesOptions {
  initialViewMode?: ViewMode
}

export function useSoftwareTemplates(options: UseSoftwareTemplatesOptions = {}) {
  const [viewMode, setViewMode] = useState<ViewMode>(options.initialViewMode || 'loaded')
  const [searchQuery, setSearchQuery] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const [sortField, setSortField] = useState<SortField>('name')
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc')
  
  // Keep an editable internal state of templates so they can be un-registered or edited
  const [templates, setTemplates] = useState<SoftwareTemplate[]>(mockSoftwareTemplates)

  const unregisterTemplate = (id: string) => {
    setTemplates(prev => prev.filter(t => t.id !== id))
  }

  const editTemplateName = (id: string, newName: string) => {
    setTemplates(prev => prev.map(t => t.id === id ? { ...t, name: newName } : t))
  }

  // Filter templates
  const filteredTemplates = useMemo(() => {
    if (viewMode === 'empty') return []
    
    return templates.filter(template => {
      const search = searchQuery.toLowerCase()
      return (
        template.name.toLowerCase().includes(search) ||
        template.owner.toLowerCase().includes(search)
      )
    })
  }, [templates, searchQuery, viewMode])

  // Sort templates
  const sortedTemplates = useMemo(() => {
    return [...filteredTemplates].sort((a, b) => {
      let comparison = 0
      if (sortField === 'name') {
        comparison = a.name.localeCompare(b.name)
      } else if (sortField === 'created') {
        comparison = a.created.localeCompare(b.created)
      } else if (sortField === 'owner') {
        comparison = a.owner.localeCompare(b.owner)
      }

      return sortDirection === 'asc' ? comparison : -comparison
    })
  }, [filteredTemplates, sortField, sortDirection])

  // Paginated templates
  const paginatedTemplates = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize
    return sortedTemplates.slice(startIndex, startIndex + pageSize)
  }, [sortedTemplates, currentPage, pageSize])

  // Total matching count
  const totalCount = filteredTemplates.length

  // Set page back to 1 if searchQuery changes
  const handleSearchChange = (query: string) => {
    setSearchQuery(query)
    setCurrentPage(1)
  }

  return {
    viewMode,
    setViewMode,
    searchQuery,
    setSearchQuery: handleSearchChange,
    currentPage,
    setCurrentPage,
    pageSize,
    setPageSize,
    sortField,
    setSortField,
    sortDirection,
    setSortDirection,
    templates: paginatedTemplates,
    totalCount,
    allTemplatesCount: templates.length,
    unregisterTemplate,
    editTemplateName,
  }
}
