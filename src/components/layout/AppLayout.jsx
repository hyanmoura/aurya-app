import PageHeader from './PageHeader'
import BottomNav from '../navigation/BottomNav'
import './AppLayout.css'

export default function AppLayout({ children, showNav = true }) {
  return (
    <div className={`app-layout${showNav ? ' app-layout--with-nav' : ''}`}>
      {children}
      {showNav && <BottomNav />}
    </div>
  )
}

export { PageHeader }
