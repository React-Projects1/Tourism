import React, { Fragment, useState, useEffect, useRef } from 'react';
import { Row, Col, InputGroup, InputGroupText, Input, Spinner } from 'reactstrap';
import Breadcrumbs from '@components/breadcrumbs';
import { useTranslation } from 'react-i18next';
import { bookingSlice, useGetBookingQuery } from '../../redux/rtkQuery/booking';
import ReactPaginate from 'react-paginate';
import PagesSpinner from '../../@core/components/spinner/Fallback-spinner';
import EmptyComponent from '../components/empty';
import Cards from './Cards';
import Filters from './Filters';
import { useDispatch } from 'react-redux';

const Booking = () => {
    const { t, i18n } = useTranslation(['global', 'booking']);
    const dispatch = useDispatch();
    const firstRender = useRef(true);

    const [currentPage, setCurrentPage] = useState(0);
    const rowsPerPage = 10;
    const [filtersParams, setFiltersParams] = useState({
        status: [],
        from: '',
        to: ''
    });

    useEffect(() => {
        if (!firstRender.current) {
            dispatch(bookingSlice.util.invalidateTags(['Booking']));
        } else {
            firstRender.current = false;
        }
    }, [i18n.language, dispatch]);

    useEffect(() => {
        setCurrentPage(0);
    }, [filtersParams,]);

    const queryParams = {
        per_page: rowsPerPage,
        page: currentPage + 1,
        from: filtersParams.from || undefined,
        to: filtersParams.to || undefined,
        status: filtersParams.status.length > 0 ? JSON.stringify(filtersParams.status) : undefined,
    };

    const { data, isLoading, isFetching, isError } = useGetBookingQuery(queryParams);

    const getStatusConfig = (status, item) => {
        const config = {
            pending: { color: 'light-warning', iconName: 'Clock', dateLabel: t('Requested at', { ns: 'booking' }), date: item.created_at },
            accepted: { color: 'light-info', iconName: 'CheckCircle', dateLabel: t('Accepted at', { ns: 'booking' }), date: item.accepted_at },
            refused: { color: 'light-danger', iconName: 'XCircle', dateLabel: t('Refused at', { ns: 'booking' }), date: item.refused_at },
            ended: { color: 'light-success', iconName: 'CheckCircle', dateLabel: t('Completed at', { ns: 'booking' }), date: item.ended_at },
            cancelled: { color: 'light-secondary', iconName: 'XCircle', dateLabel: t('Cancelled at', { ns: 'booking' }), date: item.canceled_at }
        };
        return config[status] || config.pending;
    };

    let emptyTitle = '';
    let emptyBody = '';
    const hasFilters = Object.values(filtersParams).some(val => val !== undefined && val !== null && val !== '');

    if (!data?.data?.length) {
        if (hasFilters) {
            emptyTitle = t('No Results');
            emptyBody = t('No bookings match the selected filters', { ns: 'booking' });
        } else {
            emptyTitle = t('No Data');
            emptyBody = t('No bookings have been created yet', { ns: 'booking' });
        }
    }

    const handlePageClick = (page) => setCurrentPage(page.selected);

    const CustomPagination = () => {
        if (!data?.pagination_data) return null;
        const { total, per_page } = data.pagination_data;
        const pageCount = Math.ceil(total / per_page);
        if (pageCount === 0) return null;

        return (
            <ReactPaginate
                previousLabel=''
                nextLabel=''
                forcePage={currentPage}
                onPageChange={handlePageClick}
                pageCount={pageCount}
                breakLabel='...'
                pageRangeDisplayed={2}
                marginPagesDisplayed={2}
                activeClassName='active'
                pageClassName='page-item'
                nextLinkClassName='page-link'
                nextClassName='page-item next'
                previousClassName='page-item prev'
                previousLinkClassName='page-link'
                pageLinkClassName='page-link'
                breakClassName='page-item'
                breakLinkClassName='page-link'
                containerClassName='pagination react-paginate pagination-sm justify-content-center mt-3'
            />
        );
    };

    return (
        <Fragment>
            <Breadcrumbs title={t('Bookings')} data={[{ title: t('Bookings') }]} />

            <Row>
                <Col className='mt-2'>
                    <Filters
                        filters={{
                            status: [
                                { key: 'pending', value: t('Pending', { ns: 'booking' }) },
                                { key: 'accepted', value: t('Accepted', { ns: 'booking' }) },
                                { key: 'refused', value: t('Refused', { ns: 'booking' }) },
                                { key: 'ended', value: t('Ended', { ns: 'booking' }) },
                                { key: 'cancelled', value: t('Cancelled', { ns: 'booking' }) }
                            ]
                        }}
                        setFiltersParams={setFiltersParams}
                    />
                </Col>
            </Row>

            {isError ? (
                <EmptyComponent
                    type='error'
                    title={t('Error')}
                    body={t('Something went wrong while fetching bookings.', { ns: 'booking' })}
                />
            ) : isLoading ? (
                <PagesSpinner />
            ) : !isFetching && data?.data?.length === 0 ? (
                <EmptyComponent
                    type='empty'
                    title={emptyTitle}
                    body={emptyBody}
                />
            ) : (
                <Row className='match-height'>
                    {data?.data?.map((item) => {
                        const status = getStatusConfig(item.status, item);
                        return (
                            <Cards
                                key={item.id}
                                item={item}
                                status={status}
                            />
                        );
                    })}
                </Row>
            )}

            <div className='d-flex justify-content-center mt-2'>
                <CustomPagination />
            </div>
        </Fragment>
    );
};

export default Booking;
