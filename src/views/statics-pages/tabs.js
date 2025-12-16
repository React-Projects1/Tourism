// ** Reactstrap Imports
import { Nav, NavItem, NavLink } from 'reactstrap'

// ** Icons Imports
import { HelpCircle, Phone } from 'react-feather'
import { useTranslation } from 'react-i18next';

const Tabs = ({ activeTab, toggleTab }) => {
  const { t, i18n } = useTranslation(['global', 'contact']);
  return (
    <Nav pills className='mb-2'>
      <NavItem>
        <NavLink active={activeTab === '1'} onClick={() => toggleTab('1')}>
          <Phone size={18} className='me-50' />
          <span className='fw-bold'>{t('Contact us')}</span>
        </NavLink>
      </NavItem>
      <NavItem>
        <NavLink active={activeTab === '2'} onClick={() => toggleTab('2')}>
          <HelpCircle size={18} className='me-50' />
          <span className='fw-bold'>{t('FAQ')}</span>
        </NavLink>
      </NavItem>
    </Nav>
  )
}

export default Tabs
