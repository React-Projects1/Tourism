// ** React Imports
import { useState } from 'react'

// ** Third Party Components
import ReactPaginate from 'react-paginate'
import { ChevronDown } from 'react-feather'
import DataTable from 'react-data-table-component'
import { Modal, ModalHeader, ModalBody, ModalFooter, Button, Badge } from 'reactstrap'

// ** Styles
import '@styles/react/libs/tables/react-dataTable-component.scss'

import { useGetSubscriptionsLogQuery } from '../../redux/rtkQuery/Plans'
import PagesSpinner from '../../@core/components/spinner/Fallback-spinner'
import { useTranslation } from 'react-i18next'

const LogModal = ({ isOpen, toggle }) => {
    const { t, i18n } = useTranslation(['global', 'plans']);
    const [currentPage, setCurrentPage] = useState(0)
    const rowsPerPage = 10


    const { data: response, isLoading, isError } = useGetSubscriptionsLogQuery({
        per_page: rowsPerPage,
        page: currentPage + 1
    })

    const logs = response?.data || []

    const getStatusBadge = (status) => {
        switch (status?.toLowerCase()) {
            case 'active': return 'light-success'
            case 'pending': return 'light-warning'
            default: return 'light-secondary'
        }
    }

    const handlePageClick = (page) => setCurrentPage(page.selected)

    const CustomPagination = () => {
        const count = Math.ceil((response?.pagination_data?.total || 0) / (response?.pagination_data?.per_page || rowsPerPage))
        return (
            <ReactPaginate
                previousLabel=''
                nextLabel=''
                forcePage={currentPage}
                onPageChange={handlePageClick}
                pageCount={count || 1}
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
                containerClassName={'pagination react-paginate pagination-sm justify-content-end pe-1 mt-1'}
            />
        )
    }

    const columns = [
        {
            name: t('ID'),
            sortable: true,
            width: '100px',
            cell: (row, index) => <div>{index + 1 + currentPage * rowsPerPage}</div>
        },
        {
            name: t('Subscriber', { ns: 'plans' }),
            minWidth: '150px',
            cell: row => (
                <div className='d-flex align-items-center'>
                    <img src={row.user?.avatar} className='rounded-circle me-1' style={{ width: '30px', height: '30px' }} alt='avatar' />
                    <span className='fw-bold' style={{ fontSize: '0.9rem' }}>{row.user?.name}</span>
                </div>
            )
        },

        {
            name: t('Number'),
            minWidth: '150px',
            cell: row => <small className='text-muted'>{row.user?.phone_number}</small>
        },
        {
            name: t('Store'),
            minWidth: '180px',
            cell: row => (
                <div className='d-flex align-items-center'>
                    <img src={row.service_provider?.logo_url} className='rounded me-1' style={{ width: '30px', height: '30px' }} alt='logo' />
                    <span className='fw-bold'>{row.service_provider?.name}</span>
                </div>
            )
        },
        {
            name: t('Category'),
            minWidth: '180px',
            cell: row => (
                <div className='d-flex align-items-center'>
                    <small className='text-muted'>{row.service_provider?.category_name} - {row.service_provider?.subcategory_name}</small>
                </div>
            )
        },
        {
            name: t('Plan', { ns: 'plans' }),
            minWidth: '130px',
            cell: row => (
                <div className='d-flex flex-column'>
                    <span>{row.plan?.name}</span>
                    {row.plan?.has_discount && (
                        <Badge color='light-danger' pill size="sm" style={{ fontSize: '10px' }}>
                            {t('Discount', { ns: 'plans' })} {row.plan.discount}%
                        </Badge>
                    )}
                </div>
            )
        },
        {
            name: t('Total Price', { ns: 'plans' }),
            minWidth: '130px',
            selector: row => row.total_price,
            cell: row => <span className='fw-bold text-primary'>{row.total_price?.toLocaleString()}</span>
        },
        {
            name: t('Start', { ns: 'plans' }),
            minWidth: '180px',
            cell: row => (
                <div style={{ fontSize: '0.85rem' }}>
                    <div >{row.starts_at}</div>
                </div>
            )
        },
        {
            name: t('End', { ns: 'plans' }),
            minWidth: '180px',
            cell: row => (
                <div style={{ fontSize: '0.85rem' }}>
                    <div>{row.ends_at}</div>
                </div>
            )
        },
        {
            name: t('Status'),
            minWidth: '100px',
            cell: row => (
                <Badge color={getStatusBadge(row.status_type)} pill>
                    {row.status}
                </Badge>
            )
        }
    ]

    return (
        <Modal isOpen={isOpen} toggle={toggle} centered size="xl">
            <ModalHeader toggle={toggle}>{t('Detailed Subscriptions Log', { ns: 'plans' })}</ModalHeader>
            <ModalBody>
                {isLoading ? (
                    <PagesSpinner />
                ) : isError ? (
                    <div className="text-center text-danger p-5">{t('Sorry, an error occurred while fetching subscription logs.', { ns: 'plans' })}</div>
                ) : (
                    <div className='react-dataTable'>
                        <DataTable
                            noHeader
                            pagination
                            data={logs}
                            columns={columns}
                            className='react-dataTable'
                            sortIcon={<ChevronDown size={10} />}
                            paginationComponent={CustomPagination}
                            paginationDefaultPage={currentPage + 1}
                            noDataComponent={<div className='p-2'>{t('No subscription logs available', { ns: 'plans' })}</div>}
                        />
                    </div>
                )}
            </ModalBody>
            <ModalFooter>
                <Button color="secondary" outline onClick={toggle}>{t('Close')}</Button>
            </ModalFooter>
        </Modal>
    )
}

export default LogModal
