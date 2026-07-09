import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Breadcrumb,
  BreadcrumbItem,
  Button,
  Dropdown,
  DropdownList,
  DropdownItem,
  MenuToggle,
  MenuToggleElement,
  PageSection,
  Pagination,
  SearchInput,
  Skeleton,
  Title,
  Content,
  ContentVariants,
} from '@patternfly/react-core';
import { Table, Thead, Tr, Th, Tbody, Td } from '@patternfly/react-table';
import {
  RiDeleteBinLine,
  RiEditLine,
  RiEyeLine,
  RiMore2Fill,
  RiSearchLine,
} from '@remixicon/react';
import { useTemplates } from '../../../hooks/useTemplates';
import styles from './TemplateManagementPage.module.css';

export function TemplateManagementPage() {
  const {
    templates,
    totalCount,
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
  } = useTemplates();

  const [activeKebabId, setActiveKebabId] = useState<string | null>(null);

  const handleKebabToggle = (id: string) => {
    setActiveKebabId(activeKebabId === id ? null : id);
  };

  const handleSearch = (_event: React.FormEvent<HTMLInputElement>, value: string) => {
    setSearchQuery(value);
  };

  const handleClear = () => {
    setSearchQuery('');
  };

  return (
    <React.Fragment>
      {/* Breadcrumbs and Header */}
      <PageSection variant="secondary" style={{ paddingBottom: '16px' }}>
        <Breadcrumb style={{ marginBottom: '16px' }}>
          <BreadcrumbItem>Administration</BreadcrumbItem>
          <BreadcrumbItem isActive>Software Templates</BreadcrumbItem>
        </Breadcrumb>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <Title headingLevel="h1" size="2xl">
              Software Templates ({isLoading ? '...' : totalCount})
            </Title>
            <p style={{ marginTop: '8px', color: 'var(--pf-t--global--text--color--subtle, #6a6e73)' }}>
              Manage, curate, and govern software templates used for scaffolding new developer projects.
            </p>
          </div>
          <div className={styles.helperControls}>
            <Button variant="secondary" onClick={simulateLoading} isDisabled={isLoading} size="sm">
              Simulate Loading
            </Button>
            <Button variant="secondary" onClick={forceEmptyState} isDisabled={isLoading || isEmpty} size="sm">
              Force Empty State
            </Button>
            {!isEmpty && (
              <Button variant="secondary" onClick={resetTemplates} isDisabled={isLoading} size="sm">
                Reset All Templates
              </Button>
            )}
            <Button variant="primary" onClick={registerTemplate} isDisabled={isLoading} size="sm">
              Register Template
            </Button>
          </div>
        </div>
      </PageSection>

      {/* Main Content */}
      <PageSection>
        {isLoading ? (
          // Loading Skeleton State
          <div className={styles.tableContainer}>
            <div className={styles.toolbar}>
              <div className={styles.searchBox}>
                <SearchInput placeholder="Search templates..." value={searchQuery} disabled />
              </div>
            </div>
            <Table aria-label="Loading templates table" variant="compact">
              <Thead>
                <Tr>
                  <Th width={20}>Name</Th>
                  <Th width={15}>Created</Th>
                  <Th width={15}>Owner</Th>
                  <Th width={15}>Last Updated</Th>
                  <Th width={15}>Origin</Th>
                  <Th width={10}>Actions</Th>
                </Tr>
              </Thead>
              <Tbody>
                {[...Array(5)].map((_, index) => (
                  <Tr key={index}>
                    <Td><Skeleton width="60%" screenreaderText="Loading row" /></Td>
                    <Td><Skeleton width="50%" /></Td>
                    <Td><Skeleton width="40%" /></Td>
                    <Td><Skeleton width="50%" /></Td>
                    <Td><Skeleton width="30%" /></Td>
                    <Td><Skeleton width="20%" /></Td>
                  </Tr>
                ))}
              </Tbody>
            </Table>
          </div>
        ) : isEmpty ? (
          // Empty State Layout (Responsive 2-column)
          <div className={styles.emptyStateContainer}>
            <div className={styles.emptyStateContent}>
              <Title headingLevel="h2" size="xl" style={{ marginBottom: '16px' }}>
                No software templates registered yet
              </Title>
              <Content component={ContentVariants.p} style={{ marginBottom: '24px', color: 'var(--pf-t--global--text--color--subtle, #6a6e73)' }}>
                Register a template to get started. Software templates allow developers in your organization to scaffold new projects using industry standards and pre-configured tooling.
              </Content>
              <Button variant="primary" onClick={registerTemplate} icon={<RiSearchLine size={16} />}>
                Register Template
              </Button>
            </div>
            <div className={styles.emptyStateIllustration}>
              <svg
                className={styles.illustrationSvg}
                viewBox="0 0 480 360"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                {/* Red Hat Styled Fallback/Mock Product Illustration */}
                <rect x="40" y="40" width="400" height="280" rx="16" fill="var(--pf-t--global--background--color--secondary, #f0f0f0)" stroke="var(--pf-t--global--border--color--default, #ccc)" strokeWidth="2" />
                <rect x="80" y="100" width="140" height="140" rx="8" fill="var(--pf-t--global--background--color--primary, #fff)" stroke="var(--pf-t--global--border--color--default, #ccc)" />
                <circle cx="150" cy="170" r="30" fill="var(--pf-t--global--text--color--brand, #06c)" opacity="0.1" />
                <path d="M135 170 H165 M150 155 V185" stroke="var(--pf-t--global--text--color--brand, #06c)" strokeWidth="4" strokeLinecap="round" />
                
                <rect x="240" y="100" width="160" height="20" rx="4" fill="var(--pf-t--global--text--color--brand, #06c)" opacity="0.15" />
                <rect x="240" y="140" width="160" height="12" rx="3" fill="var(--pf-t--global--text--color--subtle, #bbb)" />
                <rect x="240" y="164" width="120" height="12" rx="3" fill="var(--pf-t--global--text--color--subtle, #bbb)" />
                <rect x="240" y="188" width="140" height="12" rx="3" fill="var(--pf-t--global--text--color--subtle, #bbb)" />
                
                <rect x="80" y="260" width="320" height="40" rx="6" fill="var(--pf-t--global--background--color--primary, #fff)" stroke="var(--pf-t--global--border--color--default, #ccc)" />
                <circle cx="105" cy="280" r="8" fill="var(--pf-t--global--icon--color--info, #0066cc)" />
                <rect x="125" y="276" width="180" height="8" rx="2" fill="var(--pf-t--global--text--color--subtle, #bbb)" />
              </svg>
            </div>
          </div>
        ) : (
          // Main Loaded State with Table
          <div className={styles.tableContainer}>
            <div className={styles.toolbar}>
              <div className={styles.searchBox}>
                <SearchInput
                  placeholder="Search templates..."
                  value={searchQuery}
                  onChange={handleSearch}
                  onClear={handleClear}
                  aria-label="Search software templates input"
                />
              </div>
              <Pagination
                itemCount={totalCount}
                perPage={perPage}
                page={page}
                onSetPage={(_evt, newPage) => setPage(newPage)}
                onPerPageSelect={(_evt, newPerPage) => setPerPage(newPerPage)}
                isCompact
              />
            </div>

            <Table aria-label="Software templates table" variant="compact">
              <Thead>
                <Tr>
                  <Th width={25}>Name</Th>
                  <Th width={15}>Created</Th>
                  <Th width={15}>Owner</Th>
                  <Th width={15}>Last Updated</Th>
                  <Th width={15}>Origin</Th>
                  <Th width={15}>Actions</Th>
                </Tr>
              </Thead>
              <Tbody>
                {templates.map((template) => (
                  <Tr key={template.id}>
                    <Td dataLabel="Name">
                      <div>
                        <Link
                          to={`/administration/template-management/detail/${template.id}`}
                          style={{ fontWeight: 'bold', color: 'var(--pf-t--global--text--color--brand, #06c)' }}
                        >
                          {template.name}
                        </Link>
                        <div style={{ fontSize: '0.85em', color: 'var(--pf-t--global--text--color--subtle, #6a6e73)', marginTop: '4px' }}>
                          {template.description}
                        </div>
                      </div>
                    </Td>
                    <Td dataLabel="Created">{template.created}</Td>
                    <Td dataLabel="Owner">
                      <span style={{ fontFamily: 'monospace', padding: '2px 6px', backgroundColor: 'var(--pf-t--global--background--color--primary, #f5f5f5)', borderRadius: '4px', fontSize: '0.9em' }}>
                        {template.owner}
                      </span>
                    </Td>
                    <Td dataLabel="Last Updated">{template.lastUpdated}</Td>
                    <Td dataLabel="Origin">{template.origin}</Td>
                    <Td dataLabel="Actions">
                      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                        <Button
                          variant="plain"
                          aria-label={`Edit ${template.name}`}
                          title="Edit"
                          size="sm"
                          icon={<RiEditLine size={16} />}
                          onClick={() => alert(`Edit flow for: ${template.name}`)}
                        />
                        <Button
                          variant="plain"
                          aria-label={`View ${template.name} in Catalog`}
                          title="View in Catalog"
                          size="sm"
                          icon={<RiEyeLine size={16} />}
                          onClick={() => alert(`View in Catalog: ${template.name}`)}
                        />
                        <Dropdown
                          onSelect={() => setActiveKebabId(null)}
                          toggle={(toggleRef: React.Ref<MenuToggleElement>) => (
                            <MenuToggle
                              ref={toggleRef}
                              aria-label={`Actions for ${template.name}`}
                              variant="plain"
                              onClick={() => handleKebabToggle(template.id)}
                              isExpanded={activeKebabId === template.id}
                              icon={<RiMore2Fill size={16} />}
                            />
                          )}
                          isOpen={activeKebabId === template.id}
                          onOpenChange={(isOpen) => !isOpen && setActiveKebabId(null)}
                          shouldFocusToggleOnSelect
                        >
                          <DropdownList>
                            <DropdownItem
                              key="edit"
                              onClick={() => alert(`Edit flow for: ${template.name}`)}
                              icon={<RiEditLine size={14} />}
                            >
                              Edit
                            </DropdownItem>
                            <DropdownItem
                              key="view"
                              onClick={() => alert(`View in Catalog: ${template.name}`)}
                              icon={<RiEyeLine size={14} />}
                            >
                              View in Catalog
                            </DropdownItem>
                            <DropdownItem
                              key="unregister"
                              onClick={() => unregisterTemplate(template.id)}
                              icon={<RiDeleteBinLine size={14} style={{ color: 'var(--pf-t--global--icon--color--danger, #c9190b)' }} />}
                              style={{ color: 'var(--pf-t--global--text--color--danger, #c9190b)' }}
                            >
                              Unregister
                            </DropdownItem>
                          </DropdownList>
                        </Dropdown>
                      </div>
                    </Td>
                  </Tr>
                ))}
              </Tbody>
            </Table>

            <div className={styles.toolbar} style={{ borderTop: '1px solid var(--pf-t--global--border--color--default, #e0e0e0)' }}>
              <div></div>
              <Pagination
                itemCount={totalCount}
                perPage={perPage}
                page={page}
                onSetPage={(_evt, newPage) => setPage(newPage)}
                onPerPageSelect={(_evt, newPerPage) => setPerPage(newPerPage)}
              />
            </div>
          </div>
        )}
      </PageSection>
    </React.Fragment>
  );
}
export default TemplateManagementPage;
