// ** React Imports
import { Fragment } from 'react'

// ** Reactstrap Imports
import { Row, Col } from 'reactstrap'

// ** Components
import Breadcrumbs from '@components/breadcrumbs'

import { useTranslation } from 'react-i18next'
import Cards from './Cards'
import AddMenu from './AddMenu'
import EmptyComponent from '../components/empty'
import { useGetMenuQuery } from '../../redux/rtkQuery/menu'
import PagesSpinner from '../../@core/components/spinner/Fallback-spinner'

const Menu = () => {
    const { t } = useTranslation(['global', 'menu']);

    const userData = JSON.parse(localStorage.getItem("userData"));
    const serviceProviderId = userData?.service_provider_id;

    const { data, isLoading, isError } = useGetMenuQuery(serviceProviderId);

    return (
        <Fragment>
            <Breadcrumbs title='Menu' data={[{ title: 'Menu' }]} />

            {
                isLoading ? (
                    <PagesSpinner />
                ) : (
                    <Row>
                        <Col xs={12}>
                            <div>
                                <AddMenu />
                            </div>

                            {
                                isError || data?.data.length === 0 ? (
                                    <EmptyComponent
                                        type={isError ? 'error' : 'empty'}
                                        title={isError ? t('Error') : t('No Data')}
                                        body={isError ? t('Something went wrong while fetching menu', { ns: 'menu' }) : t('No Menu added', { ns: 'menu' })}
                                    />

                                ) : (
                                    <div>
                                        <Cards data={data?.data} />
                                    </div>
                                )
                            }

                        </Col>
                    </Row>
                )
            }

        </Fragment>
    )
}

export default Menu
