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
  PageSidebar,
  PageSidebarBody,
} from '@patternfly/react-core'

function HomePage() {
  return (
    <PageSection>
      <h1>RHDH UX Prototypes</h1>
      <p>This is the prototype scaffold. New prototypes will be added as routes.</p>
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
              </Nav>
            </PageSidebarBody>
          </PageSidebar>
        }
      >
        <Routes>
          <Route path="/" element={<HomePage />} />
        </Routes>
      </Page>
    </BrowserRouter>
  )
}
