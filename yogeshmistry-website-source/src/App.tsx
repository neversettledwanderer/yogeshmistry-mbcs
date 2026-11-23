import StudioCV from './pages/StudioCV'
import PrivacyNotice from './pages/PrivacyNotice'
import ServicesPricing from './pages/ServicesPricing'

export default function App() {
  if (/^\/services(?:\/|\/index\.html)?$/.test(window.location.pathname)) return <ServicesPricing />
  return /^\/privacy(?:\/|\/index\.html)?$/.test(window.location.pathname) ? <PrivacyNotice /> : <StudioCV />
}
