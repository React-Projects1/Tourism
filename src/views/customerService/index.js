import React, { Fragment, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import Breadcrumbs from '@components/breadcrumbs';
import { Badge, Card, CardHeader, CardTitle, Col, Row, Modal, ModalBody } from 'reactstrap';
import Filters from './Filters';
import Table from './Table';
import { customerService, useGetCustomerServiceQuery, useGetTypesAndStatusQuery } from '../../redux/rtkQuery/customerService';
import ReactPaginate from 'react-paginate';
import { AlertTriangle, Edit, HelpCircle, MessageSquare, Trash2 } from 'react-feather';
import MediaModal from './MediaModal ';
import { useDispatch } from 'react-redux';
import PagesSpinner from '../../@core/components/spinner/Fallback-spinner';
import EmptyComponent from '../components/empty';
import DeleteModal from './DeleteModal';

// ** Swiper
import 'swiper/css';
import 'swiper/css/navigation';

// ** Styles
import '@styles/react/libs/tables/react-dataTable-component.scss';

const CustomerService = () => {
    const { t, i18n } = useTranslation(['global', 'customerService']);

    const dispatch = useDispatch();
    const firstRender = useRef(true);

    const [filtersParams, setFiltersParams] = useState({});
    const [search, setSearch] = useState('');
    const [currentPage, setCurrentPage] = useState(0);
    const rowsPerPage = 10;

    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [serviceToDelete, setServiceToDelete] = useState(null);

    const toggleDeleteModal = (service = null) => {
        setServiceToDelete(service);
        setDeleteModalOpen(!deleteModalOpen);
    };

    const handleDelete = (row) => {
        toggleDeleteModal(row)
    }

    // ** Media Modal States 
    const [mediaModalOpen, setMediaModalOpen] = useState(false);
    const [mediaList, setMediaList] = useState([]);
    const [activeIndex, setActiveIndex] = useState(0);

    const openMediaModal = (media, index) => {
        setMediaList(media);
        setActiveIndex(index);
        setMediaModalOpen(true);
    };

    const closeMediaModal = () => setMediaModalOpen(false);

    // ** API 
    const { data, isLoading, isFetching, isError } = useGetCustomerServiceQuery(
        { search, per_page: rowsPerPage, page: currentPage + 1, ...filtersParams }
    );

    const { data: typesAndStatusData } = useGetTypesAndStatusQuery();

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
                activeClassName={'active'}
                pageClassName={'page-item'}
                nextLinkClassName={'page-link'}
                nextClassName={'page-item next'}
                previousClassName={'page-item prev'}
                previousLinkClassName={'page-link'}
                pageLinkClassName={'page-link'}
                breakClassName='page-item'
                breakLinkClassName='page-link'
                containerClassName={'pagination react-paginate pagination-sm justify-content-end pe-1 mt-1'}
            />

        );
    };

    useEffect(() => {
        if (!firstRender.current) {
            dispatch(customerService.util.invalidateTags(['Customer-Service']));
        } else {
            firstRender.current = false;
        }
    }, [i18n.language, dispatch]);

    const ExpandableRowContent = ({ data }) => (
        <div className='p-1 pb-0'>
            <div className='d-flex gap-1 mb-1'>
                <p className='fw-semibold text-secondary mb-0'>{t('Description')}:</p>
                <p className='fw-light mb-0'>{data.description}</p>
            </div>
            {data.admin_answer && (
                <div className='d-flex gap-1'>
                    <p className='fw-semibold text-secondary mb-0'>{t('Admin Answer')}:</p>
                    <p className='fw-light mb-0'>{data.admin_answer}</p>
                </div>
            )}
        </div>
    );

    const getTypeIcon = (type) => {
        switch (type) {
            case 'inquiry':
                return (
                    <div className='rounded-pill bg-light-info' style={{ padding: '6px' }}>
                        <HelpCircle size={18} className='text-info' />
                    </div>
                );
            case 'bug':
                return (
                    <div className='rounded-pill bg-light-danger' style={{ padding: '6px' }}>
                        <AlertTriangle size={18} className='text-danger' />
                    </div>
                );
            case 'suggestion':
                return (
                    <div className='rounded-pill bg-light-success' style={{ padding: '6px' }}>
                        <MessageSquare size={18} className='text-success' />
                    </div>
                );
            default:
                return (
                    <div className='rounded-pill bg-light-secondary' style={{ padding: '6px' }}>
                        <HelpCircle size={18} className='text-secondary' />
                    </div>
                );
        }
    };

    const columns = [
        {
            name: t('Title'),
            selector: row => row.title,
            sortable: true,

        },
        {
            name: t('Type'),
            sortable: true,
            minWidth: '200px',
            cell: row => (
                <div className='d-flex align-items-center gap-1'>
                    {getTypeIcon(row.type_type)}
                    <span className='text-capitalize'>{row.type}</span>
                </div>
            )
        },
        {
            name: t('Status'),
            sortable: true,
            cell: row => (
                <Badge
                    color={
                        row.status_type === 'pending'
                            ? 'light-warning'
                            : row.status_type === 'answered'
                                ? 'light-success'
                                : 'light-secondary'
                    }
                    className='rounded-pill'
                >
                    {row.status}
                </Badge>
            )
        },
        {
            name: t('User'),
            minWidth: '150px',
            cell: row => (
                <div className='d-flex align-items-center gap-1'>
                    <img
                        src={row.user?.avatar}
                        alt='avatar'
                        height={30}
                        width={30}
                        style={{ borderRadius: '50%' }}
                    />
                    <span>{row.user?.name}</span>
                </div>
            )
        },
        {
            name: t('Number'),
            minWidth: '150px',
            sortable: true,
            cell: row => (
                <span dir="ltr" style={{ direction: 'ltr' }}>
                    {row.user?.phone_number}
                </span>
            )
        },
        {
            name: t('Date'),
            minWidth: '150px',
            selector: row => row.date,
            sortable: true,
        },
        {
            name: t('Media'),
            cell: row => (
                row.media?.length > 0 ? (
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                        {row.media.slice(0, 3).map((item, index) => (
                            <div
                                key={item.id}
                                style={{
                                    width: 35,
                                    height: 35,
                                    borderRadius: '50%',
                                    overflow: 'hidden',
                                    border: '2px solid #fff',
                                    boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
                                    marginLeft: index === 0 ? 0 : -10,
                                    cursor: 'pointer'
                                }}
                                onClick={() => openMediaModal(row.media, index)}
                            >
                                <img
                                    src={item.media_url}
                                    alt="media"
                                    style={{
                                        width: '100%',
                                        height: '100%',
                                        objectFit: 'cover',
                                    }}
                                />
                            </div>
                        ))}
                        {row.media.length > 3 && (
                            <div
                                style={{
                                    width: 35,
                                    height: 35,
                                    borderRadius: '50%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: '#fff',
                                    fontWeight: 'bold',
                                    marginLeft: -10,
                                    boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
                                    cursor: 'pointer'
                                }}
                                onClick={() => openMediaModal(row.media, 3)}
                            >
                                +{row.media.length - 3}
                            </div>
                        )}
                    </div>
                ) : (
                    <Badge color="light-secondary" className="rounded-pill">
                        {t('No Media')}
                    </Badge>
                )
            )
        },
        {
            name: t('Actions'),
            cell: row => (
                <div className='d-flex gap-1'>
                    <div onClick={() => handleDelete(row)} className="text-danger">
                        <Trash2 size={16} />
                    </div>
                </div>
            ),
            ignoreRowClick: true,
            allowOverflow: true,
            button: true
        }


    ];

    let emptyTitle = '';
    let emptyBody = '';

    const hasFilters = Object.values(filtersParams).some(val => val !== undefined && val !== null && val !== '');
    const hasSearch = !!search;

    if (!data?.data?.length) {
        if (hasSearch && hasFilters) {
            emptyTitle = t('No Results');
            emptyBody = t('No Customer Service entries match your search query and selected filters', { ns: 'customerService' });
        } else if (hasSearch) {
            emptyTitle = t('No Results');
            emptyBody = t('No Customer Service entries match your search query', { ns: 'customerService' });
        } else if (hasFilters) {
            emptyTitle = t('No Results');
            emptyBody = t('No Customer Service entries match the selected filters', { ns: 'customerService' });
        } else {
            emptyTitle = t('No Data');
            emptyBody = t('No Customer Service entries have been added yet', { ns: 'customerService' });
        }
    }


    return (
        <Fragment>
            <Breadcrumbs title={t('Customer Service')} data={[{ title: t('Customer Service') }]} />
            <Row>
                <Col className='mt-2'>
                    <Filters
                        setFiltersParams={setFiltersParams}
                        setSearch={setSearch}
                        filters={typesAndStatusData?.data}
                    />
                </Col>
            </Row>
            {isLoading ? (
                <PagesSpinner />
            ) : isError ? (
                <EmptyComponent
                    type='error'
                    title={t('Error')}
                    body={t('Something went wrong while fetching Customer Service entries', { ns: 'customerService' })}
                />
            ) : data?.data.length === 0 ? (
                <EmptyComponent
                    type='empty'
                    title={emptyTitle}
                    body={emptyBody}
                />
            ) : (

                <>

                    <Card>
                        <CardHeader className='d-flex justify-content-between'>
                            <CardTitle tag='h4'>{t('Customer Service List', { ns: 'customerService' })}</CardTitle>
                        </CardHeader>

                        <Table
                            data={data?.data || []}
                            columns={columns}
                            isLoading={isLoading}
                            isFetching={isFetching}
                            currentPage={currentPage}
                            expandableRowsComponent={ExpandableRowContent}
                        />

                        <CustomPagination />
                    </Card>
                </>
            )}


            <MediaModal
                isOpen={mediaModalOpen}
                mediaList={mediaList}
                activeIndex={activeIndex}
                onClose={closeMediaModal}
            />

            <DeleteModal
                modalOpen={deleteModalOpen}
                toggleModal={toggleDeleteModal}
                item={serviceToDelete}
            />

        </Fragment>
    );
};

export default CustomerService;
