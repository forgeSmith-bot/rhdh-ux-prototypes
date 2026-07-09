import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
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
import { TemplateManagementPage } from './components/Administration/TemplateManagement/TemplateManagementPage'

function HomePage() {
  return (
    <PageSection>
      <h1>RHDH UX Prototypes</h1>
      <p>This is the prototype scaffold. New prototypes will be added as routes.</p>
    </PageSection>
  )
}

function TemplateDetailPage() {
  return (
    <PageSection variant="secondary">
      <h1>Software Template Detail Placeholder</h1>
      <p style={{ marginTop: '16px' }}>This is a placeholder page for the software template detail view.</p>
      <Link to="/administration/template-management" style={{ marginTop: '24px', display: 'inline-block', color: 'var(--pf-t--global--text--color--brand, #06c)' }}>
        &larr; Back to Template Management
      </Link>
    </PageSection>
  )
}

export function App() {
  return (
    <BrowserRouter>
      <Page
        masthead={
          <Masthead>
            <MastheadMain>
              <MastheadBrand>Red Hat Developer Hub</MastheadBrand>
            </MastheadMain>
            <MastheadContent />
          </Masthead>
        }
        sidebar={
          <PageSidebar>
            <PageSidebarBody>
              <Nav>
                <NavList>
                  <NavItem>
                    <Link to="/">Home</Link>
                  </NavItem>
                </NavList>
                <NavGroup title="Administration" style={{ marginTop: '16px' }}>
                  <NavList>
                    <NavItem>
                      <Link to="/administration/template-management">Software Templates</Link>
                    </NavItem>
                  </NavList>
                </NavGroup>
              </Nav>
            </PageSidebarBody>
          </PageSidebar>
        }
      >
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/administration/template-management" element={<TemplateManagementPage />} />
          <Route path="/administration/template-management/detail/:id" element={<TemplateDetailPage />} />
        </Routes>
      </Page>
    </BrowserRouter>
  )
}
