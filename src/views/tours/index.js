import React, { Fragment, useEffect, useRef, useState } from 'react';
import PagesSpinner from '../../@core/components/spinner/Fallback-spinner';
import { Button, Col, Input, InputGroup, InputGroupText, Row, Spinner } from 'reactstrap';
import EmptyComponent from '../components/empty';
import ReactPaginate from 'react-paginate';
import { PlusCircle, Search } from 'react-feather';
import Cards from './Cards';
import { useTranslation } from 'react-i18next';
import Breadcrumbs from '@components/breadcrumbs';
import Sidebar from './Sidebar';
import { toursSlice, useGetToursQuery, useShowTourQuery } from '../../redux/rtkQuery/tours';
import Filters from './Filters';
import { useDispatch } from 'react-redux';

const Tours = () => {
    const { t, i18n } = useTranslation(['global', 'tours']);
    const dispatch = useDispatch();
    const firstRender = useRef(true);

    const userData = JSON.parse(localStorage.getItem("userData"))
    const serviceProviderId = userData?.service_provider_id

    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [sidebarMode, setSidebarMode] = useState('create');
    const [selectedTourId, setSelectedTourId] = useState(null);

    const [filtersParams, setFiltersParams] = useState({});


    // ** Search
    const [search, setSearch] = useState('');
    const [searchLoading, setSearchLoading] = useState(false);

    // ** Pagination
    const [currentPage, setCurrentPage] = useState(0);
    const rowsPerPage = 9;

    // ** Fetch all Tours
    const { data, isLoading, isError, isFetching } = useGetToursQuery(
        { search, per_page: rowsPerPage, page: currentPage + 1, ...filtersParams, service_provider_id: serviceProviderId, },
    );

    // ** Fetch selected Tour data for edit mode
    const { data: tourData, isLoading: tourLoading, isFetching: tourFetching } =
        useShowTourQuery(selectedTourId, {
            skip: !selectedTourId,
        });

    const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

    const handleEditClick = (tourId) => {
        setSelectedTourId(tourId);
        setSidebarMode('edit');
        toggleSidebar();
    };

    const handleAddClick = () => {
        setSelectedTourId(null);
        setSidebarMode('create');
        toggleSidebar();
    };

    useEffect(() => {
        if (!firstRender.current) {
            dispatch(toursSlice.util.invalidateTags(['Tours']));
        } else {
            firstRender.current = false;
        }
    }, [i18n.language, dispatch]);

    const tours = data?.data || [];

    // ** Handle pagination click
    const handlePageClick = (page) => setCurrentPage(page.selected);

    // ** Reset to first page on search
    useEffect(() => {
        setCurrentPage(0);
    }, [search]);

    useEffect(() => {
        if (search) {
            setSearchLoading(true);
        }
    }, [search, currentPage]);

    useEffect(() => {
        if (!isFetching) {
            setSearchLoading(false);
        }
    }, [isFetching]);

    let emptyTitle = '';
    let emptyBody = '';

    const hasFilters = Object.values(filtersParams).some(val => val !== undefined && val !== null && val !== '');
    const hasSearch = !!search;

    if (!data?.data?.length) {
        if (hasSearch && hasFilters) {
            emptyTitle = t('No Results');
            emptyBody = t('No tours match your search query and selected filters', { ns: 'tours' });
        } else if (hasSearch) {
            emptyTitle = t('No Results');
            emptyBody = t('No tours match your search query', { ns: 'tours' });
        } else if (hasFilters) {
            emptyTitle = t('No Results');
            emptyBody = t('No tours match the selected filters', { ns: 'tours' });
        } else {
            emptyTitle = t('No Data');
            emptyBody = t('No tours have been added yet', { ns: 'tours' });
        }
    }

    // ** Custom Pagination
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
            <Breadcrumbs title={t('Tours', { ns: 'tours' })} data={[{ title: t('Tours', { ns: 'tours' }) }]} />
            {isLoading ? (
                <PagesSpinner />
            ) : (
                <div>
                    <div className="d-flex flex-wrap justify-content-between align-items-stretch align-items-md-center gap-2">
                        {/* Search Input */}
                        <Col xs='12' md='6'>
                            <InputGroup size="lg">
                                <InputGroupText>
                                    {searchLoading ? <Spinner size="sm" type="grow" /> : <Search size={14} />}
                                </InputGroupText>
                                <Input
                                    placeholder={t('Search...')}
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                />
                            </InputGroup>
                        </Col>

                        {/* Add Button */}
                        <Col xs='12' md='3' className='d-flex justify-content-end'>
                            <Button
                                color="gradient-primary"
                                className="d-flex gap-1 align-items-center justify-content-center"
                                style={{ width: '100%' }}
                                onClick={handleAddClick}
                            >
                                <span>{t('Add a new Tour', { ns: 'tours' })}</span>
                                <PlusCircle size={20} />
                            </Button>
                        </Col>
                    </div>

                    {/* Filters */}
                    <Row>
                        <Col className="mt-2">
                            <Filters
                                onFiltersChange={(newFilters) => setFiltersParams(newFilters)}
                            />
                        </Col>
                    </Row>


                    {isError ? (
                        <EmptyComponent
                            type='error'
                            title={t('Error')}
                            body={t('Something went wrong while fetching Tours.', { ns: 'tours' })}
                        />
                    ) : tours.length === 0 ? (
                        <EmptyComponent
                            type='empty'
                            title={emptyTitle}
                            body={emptyBody}
                        />
                    ) : (
                        <>
                            {/* Cards */}
                            <Row>
                                <Col xs='12'>
                                    <Cards
                                        products={tours}
                                        handleEditClick={handleEditClick}
                                    />

                                    {/* Pagination */}
                                    <div className='d-flex justify-content-center'>
                                        <CustomPagination />
                                    </div>
                                </Col>
                            </Row>
                        </>
                    )}

                </div>
            )}

            <Sidebar
                open={sidebarOpen}
                toggleSidebar={toggleSidebar}
                mode={sidebarMode}
                productData={tourData}
                productLoading={tourLoading}
                productFetching={tourFetching}
            />
        </Fragment>
    );
}

export default Tours;
