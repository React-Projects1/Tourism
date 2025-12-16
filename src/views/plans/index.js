// ** React Imports
import { useState, Fragment, useRef, useEffect } from 'react'

// ** Demo Components
import PricingCards from './PricingCards'
import PricingHeader from './PricingHeader'

// ** Styles
import '@styles/base/pages/page-pricing.scss'
import { plansSlice, useGetPlansQuery } from '../../redux/rtkQuery/Plans'
import PagesSpinner from '../../@core/components/spinner/Fallback-spinner'
import EmptyComponent from '../components/empty'
import { useTranslation } from 'react-i18next'
import { useDispatch } from 'react-redux'

const Plans = () => {
    const { t, i18n } = useTranslation(['global', 'plans']);
    const dispatch = useDispatch();
    const firstRender = useRef(true);

    const { data, isLoading, isError } = useGetPlansQuery()

    useEffect(() => {
        if (!firstRender.current) {
            dispatch(plansSlice.util.invalidateTags(['Plans']));
        } else {
            firstRender.current = false;
        }
    }, [i18n.language, dispatch]);

    return (
        <>
            {isLoading ? (<PagesSpinner color="primary" />) : isError ? (
                <EmptyComponent
                    type={isError ? 'error' : 'empty'}
                    title={isError ? t('Error') : t('No Data')}
                    body={isError ? t('Something went wrong while fetching Plans', { ns: 'plans' }) : t('No Plans', { ns: 'plans' })}
                />
            ) : (
                <div id='pricing-table'>
                    <PricingHeader />
                    <PricingCards data={data.data} />
                </div>
            )}

        </>
    )
}

export default Plans
