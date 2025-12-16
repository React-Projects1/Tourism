// ** React Imports
import { useEffect, useState } from 'react'

// ** Third Party Components
import ReactPaginate from 'react-paginate'
import { Bell, ChevronDown, Tag, User } from 'react-feather'
import DataTable from 'react-data-table-component'
import { Card, CardHeader, CardTitle, Badge, Input } from 'reactstrap'

// ** Styles
import '@styles/react/libs/tables/react-dataTable-component.scss'

import { useGetNotifQuery, useChangeNotifStatusMutation } from '../../redux/rtkQuery/notifications'
import { useTranslation } from 'react-i18next'
import EmptyComponent from '../components/empty'
import PagesSpinner from '../../@core/components/spinner/Fallback-spinner'

// ** Expandable Row Content Component
const ExpandableRowContent = ({ data }) => {
  return (
    <div className='p-1 pb-0 d-flex gap-1'>
      <p className='fw-semibold text-secondary'>BODY:</p>
      <p className='fw-light'>{data.body}</p>
    </div>
  )
}

const getNotificationIcon = (type) => {
  switch (type) {
    case 'account':
      return (
        <div className='rounded-pill bg-light-success' style={{ padding: '6px' }}>
          <User size={18} className='text-success' />
        </div>
      )
    case 'public':
      return (
        <div className='rounded-pill bg-light-info' style={{ padding: '6px' }}>
          <Tag size={18} className='text-info' />
        </div>
      )
    default:
      return (
        <div className='rounded-pill bg-light-secondary' style={{ padding: '6px' }}>
          <Bell size={18} className='text-secondary' />
        </div>
      )
  }
}

const Notifications = () => {
  const { t, i18n } = useTranslation()

  const [currentPage, setCurrentPage] = useState(0)
  const rowsPerPage = 10


  const [changeNotifStatus, { isLoading: isChanging }] = useChangeNotifStatusMutation()
  const [isEnabled, setIsEnabled] = useState(true)

  // ** Fetching data from the API
  const { data, isLoading, isError } = useGetNotifQuery({
    per_page: rowsPerPage,
    page: currentPage + 1,
    "x-lang": i18n.language
  })


  // ** Function to handle pagination
  const handlePageClick = (page) => setCurrentPage(page.selected)

  // ** Handle Toggle switch
  const handleToggle = async () => {
    try {
      setIsEnabled(!isEnabled)
      const response = await changeNotifStatus().unwrap()
      console.log("Change Notification Status Response:", response)
    } catch (error) {
      console.error("Error changing notification status:", error)
    }
  }

  // ** Custom Pagination Component
  const CustomPagination = () => {
    if (!data?.pagination_data) return null

    const { total, per_page } = data.pagination_data
    const pageCount = Math.ceil(total / per_page)

    if (pageCount === 0) return null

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

    )
  }

  // ** Table Columns
  const columns = [
    {
      name: t('ID'),
      sortable: true,
      width: '100px',
      cell: (row, index) => <div>{index + 1 + currentPage * rowsPerPage}</div>
    },
    {
      name: t('Type'),
      sortable: true,
      minWidth: '250px',
      cell: row => (
        <div className='d-flex align-items-center gap-1'>
          {getNotificationIcon(row.type)}
          <span className='me-2 text-capitalize'>{t(row.type)}</span>
        </div>
      )
    },
    {
      name: t('Title'),
      sortable: true,
      minWidth: '250px',
      cell: row => (
        <div className='d-flex align-items-center gap-1'>
          <span className='me-2'>{row.title}</span>
        </div>
      )
    },
    {
      name: t('Status'),
      selector: row => row.is_read,
      sortable: true,
      minWidth: '100px',
      cell: row => (
        !row.is_read ? (
          <Badge color='light-danger' className='rounded-pill'>
            {t('Unread')}
          </Badge>
        ) : (
          <Badge color='light-success' className='rounded-pill'>
            {t('Read')}
          </Badge>
        )
      )
    },
    {
      name: t('Date'),
      selector: row => row.date,
      sortable: true,
      minWidth: '150px'
    },
  ]

  return (
    <div>
      {isLoading ? (<PagesSpinner color="primary" />) : isError ? (
        <EmptyComponent
          type={isError ? 'error' : 'empty'}
          title={isError ? t('Error') : t('No Data')}
          body={isError ? t('Something went wrong while fetching Notifications') : t('No Notifications')}
        />
      ) : (
        <Card>
          <CardHeader className='d-flex justify-content-between'>
            <CardTitle tag='h4'>{t('Notifications List')}</CardTitle>
            <div className='form-switch'>
              <Input
                type='switch'
                id='notification-switch'
                checked={isEnabled}
                onChange={handleToggle}
                disabled={isChanging}
              />
            </div>
          </CardHeader>
          <div className='react-dataTable'>
            <DataTable
              noHeader
              data={data?.data || []}
              expandableRows
              columns={columns}
              expandOnRowClicked
              className='react-dataTable'
              pagination={false}
              sortIcon={<ChevronDown size={10} />}
              paginationDefaultPage={currentPage + 1}
              expandableRowsComponent={ExpandableRowContent}
            />
            <CustomPagination />
          </div>
        </Card>
      )}
    </div>
  )
}

export default Notifications
