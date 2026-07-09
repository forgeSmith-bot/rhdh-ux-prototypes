import React, { useState } from 'react'
import {
  Breadcrumb,
  BreadcrumbItem,
  Button,
  Card,
  CardBody,
  EmptyState,
  EmptyStateBody,
  EmptyStateFooter,
  EmptyStateActions,
  Pagination,
  PageSection,
  Skeleton,
  TextInput,
  Toolbar,
  ToolbarContent,
  ToolbarItem,
  ToolbarToggleGroup,
  Dropdown,
  DropdownList,
  MenuToggle,
  MenuToggleElement,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
} from '@patternfly/react-core'
import {
  Table,
  Thead,
  Tr,
  Th,
  Tbody,
  Td,
} from '@patternfly/react-table'
import {
  RiSearchLine,
  RiSettings4Line,
  RiFolderShieldLine,
  RiMore2Line,
  RiFilter2Line,
} from '@remixicon/react'
import { useSoftwareTemplates, SoftwareTemplate } from '../../hooks/useSoftwareTemplates'
import styles from './TemplateManagement.module.css'

export function TemplateManagementPage() {
  const {
    viewMode,
    setViewMode,
    searchQuery,
    setSearchQuery,
    currentPage,
    setCurrentPage,
    pageSize,
    setPageSize,
    sortField,
    setSortField,
    sortDirection,
    setSortDirection,
    templates,
    totalCount,
    unregisterTemplate,
    editTemplateName,
  } = useSoftwareTemplates()

  // State for Kebab menu dropdowns (per row id)
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null)

  // Modals state
  const [activeTemplate, setActiveTemplate] = useState<SoftwareTemplate | null>(null)
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [isUnregisterModalOpen, setIsUnregisterModalOpen] = useState(false)
  const [editNameInput, setEditNameInput] = useState('')

  const handleToggleDropdown = (id: string) => {
    if (openDropdownId === id) {
      setOpenDropdownId(null)
    } else {
      setOpenDropdownId(id)
    }
  }

  const handleSort = (field: 'name' | 'created' | 'owner') => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc')
    } else {
      setSortField(field)
      setSortDirection('asc')
    }
  }

  const openEditModal = (template: SoftwareTemplate) => {
    setActiveTemplate(template)
    setEditNameInput(template.name)
    setIsEditModalOpen(true)
    setOpenDropdownId(null)
  }

  const openUnregisterModal = (template: SoftwareTemplate) => {
    setActiveTemplate(template)
    setIsUnregisterModalOpen(true)
    setOpenDropdownId(null)
  }

  const handleSaveEdit = () => {
    if (activeTemplate && editNameInput.trim()) {
      editTemplateName(activeTemplate.id, editNameInput.trim())
      setIsEditModalOpen(false)
      setActiveTemplate(null)
    }
  }

  const handleConfirmUnregister = () => {
    if (activeTemplate) {
      unregisterTemplate(activeTemplate.id)
      setIsUnregisterModalOpen(false)
      setActiveTemplate(null)
    }
  }

  // Dual-column Empty State
  const renderEmptyState = () => (
    <div className={styles.emptyStateContainer} data-testid="empty-state">
      <div className={styles.emptyStateLeft}>
        <EmptyState
          variant="lg"
          style={{ padding: 0, textAlign: 'left', alignItems: 'flex-start' }}
          titleText="No software templates registered yet"
          headingLevel="h2"
          icon={() => <RiFolderShieldLine size={48} />}
        >
          <EmptyStateBody>
            Register a template to get started. Developers can use templates to scaffold new projects following your organization's standards and best practices.
          </EmptyStateBody>
          <EmptyStateFooter>
            <Button variant="primary" onClick={() => setViewMode('loaded')}>Register Template</Button>
            <EmptyStateActions style={{ marginTop: '1rem' }}>
              <Button variant="link">Learn more about templates</Button>
            </EmptyStateActions>
          </EmptyStateFooter>
        </EmptyState>
      </div>
      <div className={styles.emptyStateRight}>
        {/* Red Hat branded content illustration representation */}
        <svg
          className={styles.illustration}
          viewBox="0 0 400 300"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect width="400" height="300" rx="12" fill="var(--pf-t--global--background--color--secondary--default)" />
          {/* Base Platform / Grid */}
          <path d="M50 220 L200 130 L350 220 L200 280 Z" fill="var(--pf-t--global--background--color--status--neutral--default)" opacity="0.4" />
          <path d="M50 220 L200 130 L350 220 L200 280 Z" stroke="var(--pf-t--global--border--color--default)" strokeWidth="2" />
          {/* Floating Blocks */}
          <g transform="translate(140, 90)">
            <path d="M0 40 L60 10 L120 40 L60 70 Z" fill="var(--pf-t--global--background--color--status--info--default, #0066cc)" opacity="0.8" />
            <path d="M0 40 L0 70 L60 100 L60 70 Z" fill="var(--pf-t--global--background--color--status--info--clicked, #004080)" />
            <path d="M60 70 L60 100 L120 70 L120 40 Z" fill="var(--pf-t--global--background--color--status--info--hover, #0052a3)" />
          </g>
          {/* Small decorative floating boxes */}
          <g transform="translate(80, 130)">
            <path d="M0 20 L30 5 L60 20 L30 35 Z" fill="#EE0000" opacity="0.9" />
            <path d="M0 20 L0 35 L30 50 L30 35 Z" fill="#A30000" />
            <path d="M30 35 L30 50 L60 35 L60 20 Z" fill="#C9190B" />
          </g>
          <g transform="translate(260, 140)">
            <path d="M0 20 L30 5 L60 20 L30 35 Z" fill="var(--pf-t--global--background--color--status--success--default)" opacity="0.9" />
            <path d="M0 20 L0 35 L30 50 L30 35 Z" fill="var(--pf-t--global--background--color--status--success--clicked)" />
            <path d="M30 35 L30 50 L60 35 L60 20 Z" fill="var(--pf-t--global--background--color--status--success--hover)" />
          </g>
          {/* Connections / Dash Lines */}
          <path d="M110 155 Q 200 110 200 130" stroke="var(--pf-t--global--border--color--default)" strokeWidth="2" strokeDasharray="4 4" />
          <path d="M290 165 Q 200 150 200 130" stroke="var(--pf-t--global--border--color--default)" strokeWidth="2" strokeDasharray="4 4" />
        </svg>
      </div>
    </div>
  )

  // Loading State Skeleton matching Table Layout
  const renderLoadingState = () => (
    <div data-testid="loading-state">
      <Table aria-label="Loading templates skeleton">
        <Thead>
          <Tr>
            <Th width={25}>Name</Th>
            <Th width={15}>Created</Th>
            <Th width={15}>Owner</Th>
            <Th width={20}>Last Updated</Th>
            <Th width={15}>Origin</Th>
            <Th width={10} />
          </Tr>
        </Thead>
        <Tbody>
          {Array.from({ length: 5 }).map((_, index) => (
            <Tr key={index}>
              <Td data-label="Name">
                <Skeleton width="60%" screenreaderText="Loading name" />
              </Td>
              <Td data-label="Created">
                <Skeleton width="40%" />
              </Td>
              <Td data-label="Owner">
                <Skeleton width="50%" />
              </Td>
              <Td data-label="Last Updated">
                <Skeleton width="55%" />
              </Td>
              <Td data-label="Origin">
                <Skeleton width="45%" />
              </Td>
              <Td className={styles.actionsCell}>
                <Skeleton width="30px" height="30px" />
              </Td>
            </Tr>
          ))}
        </Tbody>
      </Table>
    </div>
  )

  // Loaded Table State
  const renderTableState = () => (
    <div data-testid="loaded-state">
      <Table aria-label="Software templates administration table">
        <Thead>
          <Tr>
            <Th
              sort={{
                sortBy: { index: sortField === 'name' ? 0 : sortField === 'created' ? 1 : 2, direction: sortDirection },
                columnIndex: 0,
                onSort: () => handleSort('name')
              }}
            >
              Name
            </Th>
            <Th
              sort={{
                sortBy: { index: sortField === 'name' ? 0 : sortField === 'created' ? 1 : 2, direction: sortDirection },
                columnIndex: 1,
                onSort: () => handleSort('created')
              }}
            >
              Created
            </Th>
            <Th
              sort={{
                sortBy: { index: sortField === 'name' ? 0 : sortField === 'created' ? 1 : 2, direction: sortDirection },
                columnIndex: 2,
                onSort: () => handleSort('owner')
              }}
            >
              Owner
            </Th>
            <Th>Last Updated</Th>
            <Th>Origin</Th>
            <Th />
          </Tr>
        </Thead>
        <Tbody>
          {templates.length === 0 ? (
            <Tr>
              <Td colSpan={6} style={{ textAlign: 'center', padding: '2rem' }}>
                No templates match the filter criteria.
              </Td>
            </Tr>
          ) : (
            templates.map((template) => (
              <Tr key={template.id}>
                <Td data-label="Name">
                  <a href={`/administration/template-management/${template.id}`} className={styles.templateLink} onClick={(e) => e.preventDefault()}>
                    {template.name}
                  </a>
                </Td>
                <Td data-label="Created">{template.created}</Td>
                <Td data-label="Owner">{template.owner}</Td>
                <Td data-label="Last Updated">{template.lastUpdated}</Td>
                <Td data-label="Origin">{template.origin}</Td>
                <Td className={styles.actionsCell}>
                  <Dropdown
                    isOpen={openDropdownId === template.id}
                    onOpenChange={(isOpen) => !isOpen && setOpenDropdownId(null)}
                    toggle={(toggleRef: React.Ref<MenuToggleElement>) => (
                      <MenuToggle
                        ref={toggleRef}
                        aria-label={`Actions for ${template.name}`}
                        variant="plain"
                        onClick={() => handleToggleDropdown(template.id)}
                        isExpanded={openDropdownId === template.id}
                      >
                        <RiMore2Line size={16} />
                      </MenuToggle>
                    )}
                  >
                    <DropdownList>
                      <Button
                        component="button"
                        variant="plain"
                        style={{ width: '100%', textAlign: 'left', padding: '6px 16px' }}
                        onClick={() => openEditModal(template)}
                      >
                        Edit
                      </Button>
                      <Button
                        component="button"
                        variant="plain"
                        style={{ width: '100%', textAlign: 'left', padding: '6px 16px' }}
                        onClick={() => {
                          setOpenDropdownId(null)
                          alert(`Viewing ${template.name} in catalog`)
                        }}
                      >
                        View in Catalog
                      </Button>
                      <Button
                        component="button"
                        variant="plain"
                        style={{ width: '100%', textAlign: 'left', padding: '6px 16px', color: 'var(--pf-t--global--text--color--status--danger--default)' }}
                        onClick={() => openUnregisterModal(template)}
                      >
                        Unregister
                      </Button>
                    </DropdownList>
                  </Dropdown>
                </Td>
              </Tr>
            ))
          )}
        </Tbody>
      </Table>
      
      {templates.length > 0 && (
        <Pagination
          itemCount={totalCount}
          perPage={pageSize}
          page={currentPage}
          onSetPage={(_, page) => setCurrentPage(page)}
          onPerPageSelect={(_, perPage) => {
            setPageSize(perPage)
            setCurrentPage(1)
          }}
          variant="bottom"
        />
      )}
    </div>
  )

  return (
    <PageSection>
      {/* Breadcrumbs */}
      <Breadcrumb style={{ marginBottom: '1rem' }}>
        <BreadcrumbItem href="#">Administration</BreadcrumbItem>
        <BreadcrumbItem isActive>Software Templates</BreadcrumbItem>
      </Breadcrumb>

      {/* Header with Title and Item Count */}
      <div className={styles.headerContainer}>
        <h1 className={styles.title}>
          Software Templates ({viewMode === 'empty' ? 0 : totalCount})
        </h1>
        <Button variant="primary" onClick={() => setViewMode('loaded')} isDisabled={viewMode === 'loading'}>
          Register Template
        </Button>
      </div>

      {/* Interactive Controls Panel for UX state transition simulations */}
      <div className={styles.controlsPanel} data-testid="controls-panel">
        <span className={styles.controlsLabel}>
          <RiSettings4Line size={16} style={{ verticalAlign: 'middle', marginRight: '4px' }} />
          UX STATE SWITCHER:
        </span>
        <Button
          variant={viewMode === 'loaded' ? 'primary' : 'secondary'}
          size="sm"
          onClick={() => setViewMode('loaded')}
        >
          Loaded State
        </Button>
        <Button
          variant={viewMode === 'empty' ? 'primary' : 'secondary'}
          size="sm"
          onClick={() => setViewMode('empty')}
        >
          Empty State
        </Button>
        <Button
          variant={viewMode === 'loading' ? 'primary' : 'secondary'}
          size="sm"
          onClick={() => setViewMode('loading')}
        >
          Loading State
        </Button>
      </div>

      {/* Card framing for search toolbar and content body */}
      <Card>
        <CardBody style={{ padding: 0 }}>
          {viewMode !== 'empty' && (
            <Toolbar id="templates-toolbar">
              <ToolbarContent>
                <ToolbarToggleGroup toggleIcon={<RiFilter2Line size={16} />} breakpoint="xl">
                  <ToolbarItem>
                    <TextInput
                      type="search"
                      aria-label="Search templates by name or owner"
                      placeholder="Search templates..."
                      value={searchQuery}
                      onChange={(_, val) => setSearchQuery(val)}
                      isDisabled={viewMode === 'loading'}
                      customIcon={<RiSearchLine size={16} />}
                    />
                  </ToolbarItem>
                </ToolbarToggleGroup>
              </ToolbarContent>
            </Toolbar>
          )}

          {/* Conditional state rendering */}
          {viewMode === 'loading' && renderLoadingState()}
          {viewMode === 'empty' && renderEmptyState()}
          {viewMode === 'loaded' && renderTableState()}
        </CardBody>
      </Card>

      {/* Edit Name Modal */}
      <Modal
        title="Edit Template"
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        variant="small"
      >
        <ModalHeader title="Edit Software Template Name" />
        <ModalBody>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label htmlFor="edit-name-input" style={{ fontWeight: 'bold' }}>Template Name</label>
            <TextInput
              id="edit-name-input"
              value={editNameInput}
              onChange={(_, val) => setEditNameInput(val)}
              autoFocus
            />
          </div>
        </ModalBody>
        <ModalFooter>
          <Button key="confirm" variant="primary" onClick={handleSaveEdit}>
            Save
          </Button>
          <Button key="cancel" variant="link" onClick={() => setIsEditModalOpen(false)}>
            Cancel
          </Button>
        </ModalFooter>
      </Modal>

      {/* Unregister Confirmation Modal */}
      <Modal
        title="Unregister Software Template"
        isOpen={isUnregisterModalOpen}
        onClose={() => setIsUnregisterModalOpen(false)}
        variant="small"
      >
        <ModalHeader title="Unregister Software Template" />
        <ModalBody>
          Are you sure you want to unregister <strong>{activeTemplate?.name}</strong>? This action cannot be undone.
        </ModalBody>
        <ModalFooter>
          <Button key="confirm" variant="danger" onClick={handleConfirmUnregister}>
            Unregister
          </Button>
          <Button key="cancel" variant="link" onClick={() => setIsUnregisterModalOpen(false)}>
            Cancel
          </Button>
        </ModalFooter>
      </Modal>
    </PageSection>
  )
}
export default TemplateManagementPage;
