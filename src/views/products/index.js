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
import { productsSlice, useGetFiltersQuery, useGetProductsQuery, useShowProductQuery } from '../../redux/rtkQuery/products';
import Filters from './Filters';
import { useDispatch } from 'react-redux';

const Products = () => {

    const { t, i18n } = useTranslation(['global', 'products']);
    const userData = JSON.parse(localStorage.getItem("userData"))
    const serviceProviderId = userData?.service_provider_id
    const dispatch = useDispatch();
    const firstRender = useRef(true);

    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [sidebarMode, setSidebarMode] = useState('create');
    const [selectedProductId, setSelectedProductId] = useState(null);

    const [filtersParams, setFiltersParams] = useState({});
    const [search, setSearch] = useState('');
    const [searchLoading, setSearchLoading] = useState(false);

    // ** Pagination
    const [currentPage, setCurrentPage] = useState(0);
    const rowsPerPage = 9;

    // ** Fetch all Products
    const { data, isLoading, isError, isFetching } = useGetProductsQuery(
        { ...filtersParams, search, per_page: rowsPerPage, page: currentPage + 1, service_provider_id: serviceProviderId, },
    );

    // ** Fetch selected Products data for edit mode
    const { data: productData, isLoading: productLoading, isFetching: productFetching } = useShowProductQuery(selectedProductId, {
        skip: !selectedProductId,
    });

    // ** Fetch all Filters
    const { data: filterData, isLoading: filterLoading, isError: filterError } = useGetFiltersQuery();

    const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

    const handleEditClick = (productId) => {
        setSelectedProductId(productId);
        setSidebarMode('edit');
        toggleSidebar();
    };

    const handleAddClick = () => {
        setSelectedProductId(null);
        setSidebarMode('create');
        toggleSidebar();
    };

    const products = data?.data || [];
    const filters = filterData?.data || [];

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
    }, [search, currentPage, filtersParams]);

    useEffect(() => {
        if (!isFetching) {
            setSearchLoading(false);
        }
    }, [isFetching]);

    useEffect(() => {
        if (!firstRender.current) {
            dispatch(productsSlice.util.invalidateTags(['Products']));
        } else {
            firstRender.current = false;
        }
    }, [i18n.language, dispatch]);

    let emptyTitle = '';
    let emptyBody = '';

    const hasFilters = Object.values(filtersParams).some(val => val !== undefined && val !== null && val !== '');
    const hasSearch = !!search;

    if (!data?.data?.length) {
        if (hasSearch && hasFilters) {
            emptyTitle = t('No Results');
            emptyBody = t('No products match your search query and selected filters', { ns: 'products' });
        } else if (hasSearch) {
            emptyTitle = t('No Results');
            emptyBody = t('No products match your search query', { ns: 'products' });
        } else if (hasFilters) {
            emptyTitle = t('No Results');
            emptyBody = t('No products match the selected filters', { ns: 'products' });
        } else {
            emptyTitle = t('No Data');
            emptyBody = t('No products have been added yet', { ns: 'products' });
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
            <Breadcrumbs title={t('Products', { ns: 'products' })} data={[{ title: t('Products', { ns: 'products' }) }]} />
            {isLoading && filterLoading ? (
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
                                <span>{t('Add a new Product', { ns: 'products' })}</span>
                                <PlusCircle size={20} />
                            </Button>
                        </Col>
                    </div>

                    {/* Filters */}
                    <Row>
                        <Col className="mt-2">
                            <Filters
                                filters={filters}
                                onFiltersChange={(newFilters) => setFiltersParams(newFilters)}
                            />
                        </Col>
                    </Row>

                    {isError ? (
                        <EmptyComponent
                            type='error'
                            title={t('Error')}
                            body={t('Something went wrong while fetching Products.', { ns: 'products' })}
                        />
                    ) : !isLoading && !isFetching && products.length === 0 ? (
                        <EmptyComponent
                            type='empty'
                            title={emptyTitle}
                            body={emptyBody}
                        />
                    ) : (
                        <>
                            <Row>
                                <Col xs='12'>
                                    <Cards
                                        products={products}
                                        handleEditClick={handleEditClick}
                                    />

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
                productData={productData}
                productLoading={productLoading}
                productFetching={productFetching}
            />
        </Fragment>
    );
}

export default Products;
