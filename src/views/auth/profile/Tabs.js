// ** React Imports
import { Fragment } from 'react'
import { useTranslation } from 'react-i18next'

// ** Reactstrap Imports
import { Nav, NavItem, NavLink, TabContent, TabPane } from 'reactstrap'

// ** Icons Imports
import { CreditCard, Lock, Shield, User } from 'react-feather'

// ** User Components
import LoginHistory from './login-history'
import AccountTab from './Account'
import PrivacyTab from './privacy'
import PaymentHistory from './PaymentHistory'

const UserTabs = ({ active, toggleTab, id, data }) => {
  const { t } = useTranslation(['global', 'profile','plans'])

  return (
    <Fragment>
      <Nav pills className='mb-2'>
        <NavItem>
          <NavLink active={active === '1'} onClick={() => toggleTab('1')}>
            <User className='font-medium-3 me-50' />
            <span className='fw-bold'>{t('Account', { ns: 'profile' })}</span>
          </NavLink>
        </NavItem>
        <NavItem>
          <NavLink active={active === '2'} onClick={() => toggleTab('2')}>
            <Lock className='font-medium-3 me-50' />
            <span className='fw-bold'>{t('Privacy', { ns: 'profile' })}</span>
          </NavLink>
        </NavItem>
        <NavItem>
          <NavLink active={active === '3'} onClick={() => toggleTab('3')}>
            <Shield className='font-medium-3 me-50' />
            <span className='fw-bold'>{t('Login history', { ns: 'profile' })}</span>
          </NavLink>
        </NavItem>

        <NavItem>
          <NavLink active={active === '4'} onClick={() => toggleTab('4')}>
            <CreditCard className='font-medium-3 me-50' />
            <span className='fw-bold'>{t('Payment history', { ns: 'plans' })}</span>
          </NavLink>
        </NavItem>
      </Nav>
      <TabContent activeTab={active}>
        <TabPane tabId='1'>
          <AccountTab data={data} />
        </TabPane>
        <TabPane tabId='2'>
          <PrivacyTab id={id} data={data} />
        </TabPane>
        <TabPane tabId='3'>
          <LoginHistory id={id} />
        </TabPane>
        <TabPane tabId='4'>
          <PaymentHistory id={id} />
        </TabPane>
      </TabContent>
    </Fragment>
  )
}
export default UserTabs
