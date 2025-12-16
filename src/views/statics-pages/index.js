// ** React Imports
import { Fragment, useState } from 'react'

// ** Reactstrap Imports
import { Row, Col, TabContent, TabPane } from 'reactstrap'

// ** Components
import Tabs from './tabs'
import Breadcrumbs from '@components/breadcrumbs'

// ** Styles
import '@styles/react/libs/editor/editor.scss'
import '@styles/react/libs/flatpickr/flatpickr.scss'
import '@styles/react/pages/page-account-settings.scss'

import PagesSpinner from '../../@core/components/spinner/Fallback-spinner'
import ContactUs from './content/contact-us'
import Faq from './content/faq'


const StaticPages = () => {

  const [activeTab, setActiveTab] = useState('1')

  const toggleTab = tab => {
    if (activeTab !== tab) setActiveTab(tab)
  }

  return (
    <Fragment>
      <Breadcrumbs title='Managing static pages' data={[{ title: 'Managing static pages' }]} />
      <Row>
        <Col xs={12}>
          <Tabs className='mb-2' activeTab={activeTab} toggleTab={toggleTab} />
          <>
            <TabContent activeTab={activeTab}>
              <TabPane tabId='1'>
                <ContactUs activeTab={activeTab} />
              </TabPane>
            </TabContent>
            <TabContent activeTab={activeTab}>
              <TabPane tabId='2'>
                <Faq />
              </TabPane>
            </TabContent>
          </>
        </Col>
      </Row>
    </Fragment>
  )
}

export default StaticPages
