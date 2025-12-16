// ** React Imports
import { Fragment, useState } from 'react'
import Info from '../tabs/Info'

import { Briefcase, Clock, Image, Info as InfoIcon, Star } from 'react-feather'

// ** Reactstrap Imports
import { TabContent, TabPane, Nav, NavItem, NavLink, Card } from 'reactstrap'
import WorkHours from './workHours/WorkHours'
import Album from './album'
import Services from './services'
import { useTranslation } from 'react-i18next'
import { useGetRateQuery, useGetRateServiceProviderQuery } from '../../../redux/rtkQuery/rate'
import Rate from '../../components/ratingsAndReviews/Rate'
import Review from '../../components/ratingsAndReviews/Review'

const Tabs = ({ profile ,serviceProviderId }) => {
    const { t } = useTranslation(['global', 'myStoreProfile']);
    const [active, setActive] = useState('1')

    const toggle = tab => {
        if (active !== tab) {
            setActive(tab)
        }
    }

    const { data: rateResponse, isLoading: rateLoading, error: rateError } = useGetRateQuery(serviceProviderId, {
        skip: !serviceProviderId
    })

    const { data: rateServiceProviderResponse, isLoading: rateServiceProviderLoading, error: rateServiceProviderError } = useGetRateServiceProviderQuery(serviceProviderId, {
        skip: !serviceProviderId
    })


    const isLoadingRate = rateLoading || rateServiceProviderLoading
    const isErrorRate = rateError || rateServiceProviderError

    const rateData = rateResponse?.data || []
    const averageRate = rateResponse?.average || 0
    const totalReviews = rateResponse?.total_reviews || 0

    return (

        <Card className='p-2 '>
            <Nav tabs fill className=' border-bottom'>
                <NavItem>
                    <NavLink
                        active={active === '1'}
                        onClick={() => {
                            toggle('1')
                        }}
                    >
                        <InfoIcon size={16} className="me-50" />
                        {t('Info', { ns: 'global' })}
                    </NavLink>
                </NavItem>
                <NavItem>
                    <NavLink
                        active={active === '2'}
                        onClick={() => toggle('2')}
                    >
                        <Clock size={16} className="me-50" />
                        {t('Work Hours', { ns: 'global' })}
                    </NavLink>
                </NavItem>
                <NavItem>
                    <NavLink
                        active={active === '3'}
                        onClick={() => {
                            toggle('3')
                        }}
                    >
                        <Image size={16} className="me-50" />
                        {t("Album", { ns: 'global' })}
                    </NavLink>
                </NavItem>

                <NavItem>
                    <NavLink
                        active={active === '4'}
                        onClick={() => {
                            toggle('4')
                        }}
                    >
                        <Briefcase size={16} className="me-50" />
                        {t("Services", { ns: 'global' })}
                    </NavLink>
                </NavItem>
                <NavItem>
                    <NavLink
                        active={active === '5'}
                        onClick={() => {
                            toggle('5')
                        }}
                    >
                        <Star size={16} className="me-50" />
                        {t("Rate", { ns: 'global' })}
                    </NavLink>
                </NavItem>
            </Nav>
            <TabContent className='py-50' activeTab={active}>
                <TabPane tabId='1'>
                    <Info profile={profile} />
                </TabPane>
                <TabPane tabId='2'>
                    <WorkHours profile={profile} />
                </TabPane>
                <TabPane tabId='3'>
                    <Album />
                </TabPane>
                <TabPane tabId='4'>
                    <Services />
                </TabPane>
                <TabPane tabId='5'>
                    <div>
                        <Rate
                            data={rateData}
                            average={averageRate}
                            totalReviews={totalReviews}
                        />
                    </div>

                    <Review data={rateServiceProviderResponse?.data || []} />
                </TabPane>
            </TabContent>
        </Card>
    )
}
export default Tabs
