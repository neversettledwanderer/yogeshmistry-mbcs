import { renderToString } from 'react-dom/server'
import ServicesPricing from './pages/ServicesPricing'

export function renderServices() {
  return renderToString(<ServicesPricing />)
}

export { profile, projects } from './data/cv'
export { serviceTiers } from './data/services'
import StudioCV from './pages/StudioCV'
import PrivacyNotice from './pages/PrivacyNotice'
export function renderHome() { return renderToString(<StudioCV />) }
export function renderPrivacy() { return renderToString(<PrivacyNotice />) }
