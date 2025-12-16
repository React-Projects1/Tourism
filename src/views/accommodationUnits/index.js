import React, { Fragment, useState, useEffect, useRef } from 'react';
import { Row, Col, Button, InputGroup, InputGroupText, Input, Spinner } from 'reactstrap';
import Breadcrumbs from '@components/breadcrumbs';
import { useTranslation } from 'react-i18next';
import { AccommodationUnitsSlice, useGetAccommodationUnitsQuery, useGetFiltersQuery, useShowAccommodationUnitQuery } from "../../redux/rtkQuery/AccommodationUnits";
import { PlusCircle, Search } from 'react-feather';
import ReactPaginate from 'react-paginate';

// ** Styles
import '@styles/react/apps/app-ecommerce.scss';
import Cards from './Cards';
import Filters from './Filters';
import Sidebar from './Sidebar';
import PagesSpinner from '../../@core/components/spinner/Fallback-spinner';
import EmptyComponent from '../components/empty';
import { useDispatch } from 'react-redux';

const AccommodationUnits = () => {
  const { t, i18n } = useTranslation(['global', 'accommodationUnits']);

  const userData = JSON.parse(localStorage.getItem("userData"))
  const serviceProviderId = userData?.service_provider_id

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarMode, setSidebarMode] = useState('create');
  const [selectedUnitId, setSelectedUnitId] = useState(null);
  const dispatch = useDispatch();
  const firstRender = useRef(true);

  const [filtersParams, setFiltersParams] = useState({});
  const [search, setSearch] = useState('');
  const [searchLoading, setSearchLoading] = useState(false);

  // ** Pagination
  const [currentPage, setCurrentPage] = useState(0);
  const rowsPerPage = 9;

  // ** Fetch all units
  const { data, isLoading, isError, isFetching } = useGetAccommodationUnitsQuery(
    {
      ...filtersParams, search, per_page: rowsPerPage, page: currentPage + 1,
      service_provider_id: serviceProviderId,
    }
  );

  // ** Fetch selected unit data for edit mode
  const { data: unitData, isLoading: unitLoading, isFetching: unitFetching } = useShowAccommodationUnitQuery(selectedUnitId, {
    skip: !selectedUnitId,
  });

  // ** Fetch all Filters
  const { data: filterData, isLoading: filterLoading, isError: filterError } = useGetFiltersQuery();

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  const handleEditClick = (unitId) => {
    setSelectedUnitId(unitId);
    setSidebarMode('edit');
    toggleSidebar();
  };

  useEffect(() => {
    if (!firstRender.current) {
      dispatch(AccommodationUnitsSlice.util.invalidateTags(['AccommodationUnits']));
    } else {
      firstRender.current = false;
    }
  }, [i18n.language, dispatch]);

  const handleAddClick = () => {
    setSelectedUnitId(null);
    setSidebarMode('create');
    toggleSidebar();
  };

  const units = data?.data || [];
  
  const filters = filterData?.data || [];

  // ** Handle pagination click
  const handlePageClick = (page) => setCurrentPage(page.selected);

  // ** Reset to first page on search
  useEffect(() => {
    setCurrentPage(0);
  }, [search]);

  useEffect(() => {
    if (!isFetching) {
      setSearchLoading(false);
    } else if (search) {
      setSearchLoading(true);
    }
  }, [search, isFetching]);


  let emptyTitle = '';
  let emptyBody = '';

  const hasFilters = Object.values(filtersParams).some(val => val !== undefined && val !== null && val !== '');
  const hasSearch = !!search;

  if (!data?.data?.length) {
    if (hasSearch && hasFilters) {
      emptyTitle = t('No Results');
      emptyBody = t('No Accommodation Units match your search query and selected filters', { ns: 'accommodationUnits' });
    } else if (hasSearch) {
      emptyTitle = t('No Results');
      emptyBody = t('No Accommodation Units match your search query', { ns: 'accommodationUnits' });
    } else if (hasFilters) {
      emptyTitle = t('No Results');
      emptyBody = t('No Accommodation Units match the selected filters', { ns: 'accommodationUnits' });
    } else {
      emptyTitle = t('No Data');
      emptyBody = t('No Accommodation Units have been added yet', { ns: 'accommodationUnits' });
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
      <Breadcrumbs title={t('Accommodation Units')} data={[{ title: t('Accommodation Units') }]} />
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
            <Col xs='12' md='4' className='d-flex justify-content-end'>
              <Button
                color="gradient-primary"
                className="d-flex gap-1 align-items-center justify-content-center"
                style={{ width: '100%' }}
                onClick={handleAddClick}
              >
                <span>{t("Add a new Accommodation Unit", { ns: 'accommodationUnits' })}</span>
                <PlusCircle size={20} />
              </Button>
            </Col>
          </div>
          {/* Filters */}
          <Row>
            <Col className='mt-2'>
              <Filters onFiltersChange={(newFilters) => setFiltersParams(newFilters)} filters={filters} />
            </Col>
          </Row>

          {isError ? (
            <EmptyComponent
              type='error'
              title={t('Error')}
              body={t('Something went wrong while fetching Accommodation Units.', { ns: 'accommodationUnits' })}
            />
          ) : !isLoading && !isFetching && units.length === 0 ? (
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
                    units={units}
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
        unitData={unitData}
        unitLoading={unitLoading}
        unitFetching={unitFetching}
      />
    </Fragment>
  );
};

export default AccommodationUnits;
