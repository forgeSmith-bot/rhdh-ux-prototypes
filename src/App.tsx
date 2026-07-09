import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom'
import {
  Page,
  PageSection,
  Masthead,
  MastheadMain,
  MastheadBrand,
  MastheadContent,
  Nav,
  NavItem,
  NavList,
  NavGroup,
  PageSidebar,
  PageSidebarBody,
} from '@patternfly/react-core'
import { TemplateManagementPage } from './components/TemplateManagement/TemplateManagementPage'

function HomePage() {
  return (
    <PageSection>
      <h1 style={{ marginBottom: '1rem', fontWeight: 'var(--pf-t--global--font--weight--bold)' }}>RHDH UX Prototypes</h1>
      <p style={{ marginBottom: '1.5rem' }}>This is the prototype scaffold. New prototypes will be added as routes.</p>
      <div style={{ display: 'flex', gap: '1rem' }}>
        <Link to="/administration/template-management" style={{
          padding: '0.75rem 1.5rem',
          backgroundColor: 'var(--pf-t--global--background--color--status--info--default, #0066cc)',
          color: '#ffffff',
          borderRadius: 'var(--pf-t--global--border--radius--medium)',
          textDecoration: 'none',
          fontWeight: 'bold'
        }}>
          Go to Software Template Management
        </Link>
      </div>
    </PageSection>
  )
}

function NavigationItems() {
  const location = useLocation()
  
  return (
    <Nav>
      <NavList>
        <NavItem isActive={location.pathname === '/'}>
          <Link to="/">Home</Link>
        </NavItem>
      </NavList>
      <NavGroup title="Administration">
        <NavList>
          <NavItem isActive={location.pathname === '/administration/template-management'}>
            <Link to="/administration/template-management">Software Templates</Link>
          </NavItem>
        </NavList>
      </NavGroup>
    </Nav>
  )
}

export function App() {
  return (
    <BrowserRouter>
      <Page
        masthead={
          <Masthead>
            <MastheadMain>
              <MastheadBrand style={{ fontWeight: 'bold', color: 'var(--pf-t--global--text--color--regular)' }}>
                Red Hat Developer Hub
              </MastheadBrand>
            </MastheadMain>
            <MastheadContent />
          </Masthead>
        }
        sidebar={
          <PageSidebar>
            <PageSidebarBody>
              <NavigationItems />
            </PageSidebarBody>
          </PageSidebar>
        }
      >
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/administration/template-management" element={<TemplateManagementPage />} />
        </Routes>
      </Page>
    </BrowserRouter>
  )
}
