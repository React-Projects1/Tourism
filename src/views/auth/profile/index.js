// ** React Imports
import { useState } from 'react'

// ** Reactstrap Imports
import { Row, Col } from 'reactstrap'

// ** User View Components
import UserTabs from './Tabs'
import UserInfoCard from './UserInfoCard'
import PageSpinner from '../../../@core/components/spinner/Fallback-spinner'

// ** Styles
import '@styles/react/apps/app-users.scss'

// ** Redux Hook
import { useProfileQuery } from '../../../redux/rtkQuery/admin'
import { useTranslation } from 'react-i18next'


const AdminProfile = () => {
  const { t, i18n } = useTranslation(['global', 'profile'])
  const { data, isLoading } = useProfileQuery({ "x-lang": i18n.language })
  const [active, setActive] = useState('1')

  const toggleTab = tab => {
    if (active !== tab) setActive(tab)
  }

  return (
    <div >
      {isLoading || !data?.data ? (
        <PageSpinner />
      ) : (
        <Row className='d-flex justify-content-center'>
          <Col xl='4' lg='5' xs={{ order: 1 }} md={{ order: 0, size: 8 }}>
            <UserInfoCard selectedUser={data.data} />
          </Col>
          <Col xl='8' lg='7' xs={{ order: 0 }} md={{ order: 1, size: 8 }}>
            <UserTabs active={active} toggleTab={toggleTab} data={data.data} />
          </Col>
        </Row>
      )}
    </div>
  )
}

export default AdminProfile
