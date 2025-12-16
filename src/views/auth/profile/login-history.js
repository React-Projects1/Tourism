import React, { Fragment, useEffect, useState } from 'react'
import { Card, CardHeader, CardTitle, CardBody, Button, Spinner } from 'reactstrap';
import { useTranslation } from 'react-i18next'

// ** Third Party Components
import ReactPaginate from 'react-paginate'
import { ChevronDown } from 'react-feather'
import DataTable from 'react-data-table-component'

// ** RTK Query
import { useLoginHistoryQuery } from '../../../redux/rtkQuery/admin'
import LoginHistoryModal from './LoginHistoryModal'
import PagesSpinner from '../../../@core/components/spinner/Fallback-spinner';
// ** Styles
import '@styles/react/libs/tables/react-dataTable-component.scss'

const LoginHistory = () => {
  const { t, i18n } = useTranslation(['global', 'profile'])
  const [show, setShow] = useState(false)
  const [currentPage, setCurrentPage] = useState(0)
  const rowsPerPage = 10

  const { data, isLoading } = useLoginHistoryQuery({
    per_page: rowsPerPage,
    page: currentPage + 1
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
      name: t('ID', { ns: 'profile' }),
      sortable: true,
      width: '80px',
      cell: (row, index) => (
        <div title={index + 1 + currentPage * rowsPerPage}>
          {index + 1 + currentPage * rowsPerPage}
        </div>
      )
    },
    {
      name: t('Device', { ns: 'profile' }),
      selector: row => row.device,
      sortable: true,
      grow: 1,
      cell: row => <div title={row.device}>{row.device}</div>
    },
    {
      name: t('Location', { ns: 'profile' }),
      selector: row => row.location,
      sortable: true,
      grow: 1,
      cell: row => <div title={row.location}>{row.location}</div>
    },
    {
      name: t('Recent Activity', { ns: 'profile' }),
      selector: row => row.created_at,
      sortable: true,
      grow: 1,
      cell: row => <div title={row.created_at}>{row.created_at}</div>
    }
  ]

  return (
    <Fragment>
      <Card>
        <CardHeader className='border-bottom d-flex justify-content-between align-items-center'>
          <CardTitle tag='h4' className='d-flex justify-content-between align-items-center w-100'>
            <CardTitle tag='h4'>{t('Login history', { ns: 'profile' })}</CardTitle>
            <Button color='primary' outline className='me-1' onClick={() => setShow(!show)}>
              {t('View active sessions', { ns: 'profile' })}
            </Button>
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
      <LoginHistoryModal show={show} setShow={setShow} />
    </Fragment>
  )
}

export default LoginHistory
