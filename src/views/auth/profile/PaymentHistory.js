import React, { Fragment, useEffect, useState } from 'react'
import { Card, CardHeader, CardTitle, CardBody, Button, Spinner } from 'reactstrap';
import { useTranslation } from 'react-i18next'

// ** Third Party Components
import ReactPaginate from 'react-paginate'
import { ChevronDown } from 'react-feather'
import DataTable from 'react-data-table-component'

// ** RTK Query
import { usePaymentHistoryQuery } from '../../../redux/rtkQuery/admin'
import PagesSpinner from '../../../@core/components/spinner/Fallback-spinner';
// ** Styles
import '@styles/react/libs/tables/react-dataTable-component.scss'

const PaymentHistory = () => {
    const { t, i18n } = useTranslation(['global', 'profile', 'plans'])
    const [currentPage, setCurrentPage] = useState(0)
    const rowsPerPage = 10

    const { data, isLoading } = usePaymentHistoryQuery({
        per_page: rowsPerPage,
        page: currentPage + 1,
        "x-lang": i18n.language
    })


    const handlePagination = page => setCurrentPage(page.selected)

    const CustomPagination = () => {
        if (!data?.pagination_data) {
            return null;
        }

        const { total, per_page } = data.pagination_data;
        const pageCount = Math.ceil(total / per_page);

        if (pageCount <= 1) {
            return null;
        }

        return (

            <ReactPaginate
                previousLabel=''
                nextLabel=''
                forcePage={currentPage}
                onPageChange={handlePagination}
                pageCount={pageCount}
                breakLabel={'...'}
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

    const columns = [
        {
            name: '#',
            width: '70px',
            cell: (row, index) => (
                <div className="fw-bold">
                    {index + 1 + currentPage * rowsPerPage}
                </div>
            )
        },
        {
            name: t('Date'),
            selector: row => row.created_at,
            sortable: true,
            minWidth: '160px',
            cell: row => (
                <span className="text-muted">
                    {row.created_at}
                </span>
            )
        },
        {
            name: t('Description'),
            selector: row => row.description,
            sortable: true,
            grow: 2,
            cell: row => (
                <span title={row.description} style={{ whiteSpace: 'normal' }}>
                    {row.description}
                </span>
            )
        },

        {
            name: t('Provider', { ns: 'plans' }),
            selector: row => row.payment_provider,
            sortable: true,
            minWidth: '140px',
            cell: row => (
                <span className="fw-medium">
                    {row.payment_provider}
                </span>
            )
        },
        {
            name: t('Type'),
            selector: row => row.type,
            sortable: true,
            minWidth: '100px',
            cell: row => (
                <span className="badge bg-light-primary">
                    {row.type}
                </span>
            )
        },
        {
            name: t('Deposit', { ns: 'plans' }),
            selector: row => row.is_deposit,
            sortable: true,
            minWidth: '130px',
            cell: row =>
                row.is_deposit ? (
                    <span className="badge bg-light-info">
                        {t('Deposit', { ns: 'plans' })}
                    </span>
                ) : (
                    <span className="badge bg-light-secondary">
                        {t('Full', { ns: 'plans' })}
                    </span>
                )
        },
        {
            name: t('Amount', { ns: 'plans' }),
            selector: row => row.total_price,
            sortable: true,
            right: true,
            minWidth: '130px',
            cell: row => (
                <span className="fw-bolder text-success">
                    {row.total_price?.toLocaleString()} SYP
                </span>
            )
        }
    ]


    return (
        <Fragment>
            <Card>
                <CardHeader className='border-bottom d-flex justify-content-between align-items-center'>
                    <CardTitle tag='h4' className='d-flex justify-content-between align-items-center w-100'>
                        <CardTitle tag='h4'>{t('Payment history', { ns: 'plans' })}</CardTitle>
                    </CardTitle>
                </CardHeader>
                <CardBody className='my-2 py-25' >
                    {isLoading ? (
                        <PagesSpinner />
                    ) : (
                        <div className='react-dataTable'>
                            <DataTable
                                noHeader
                                data={data?.data || []}
                                columns={columns}
                                expandOnRowClicked
                                className='react-dataTable'
                                pagination={false}
                                sortIcon={<ChevronDown size={10} />}
                                paginationDefaultPage={currentPage + 1}
                            />
                            <CustomPagination />
                        </div>
                    )}
                </CardBody>

            </Card>
        </Fragment>
    )
}

export default PaymentHistory
