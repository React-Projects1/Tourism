import React, { useState, useEffect } from 'react'
import { Row, Col, Card, CardTitle, UncontrolledAccordion, AccordionItem, AccordionHeader, AccordionBody, UncontrolledDropdown, DropdownToggle, DropdownMenu, DropdownItem, Button, Spinner } from 'reactstrap'
import { Edit, Trash, PlusCircle, MoreVertical } from 'react-feather'
import { useTranslation } from 'react-i18next'
import ReactPaginate from 'react-paginate'

// ** Components
import SuccessAlert from '../../../components/handleStatusCode/success'
import ErrorAlert from '../../../components/handleStatusCode/error'
import PagesSpinner from '../../../../@core/components/spinner/Fallback-spinner'
import EmptyComponent from '../../../components/empty'
import SidebarFAQ from './Sidebar'
import DeleteModal from './DeleteModal'

// ** Redux
import { useGetFaqQuery, useDeleteFaqMutation, useShowFaqMutation } from '../../../../redux/rtkQuery/statics-pages/faq'

// ** Custom Hooks
import { useSkin } from '@hooks/useSkin'

const Faqs = () => {
  const { t, i18n } = useTranslation(['global', 'FAQ']);
  const { skin } = useSkin()

  // ** State
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [editFAQ, setEditFAQ] = useState(null)
  const [deleteModalOpen, setDeleteModalOpen] = useState(false)
  const [selectedFAQ, setSelectedFAQ] = useState(null)
  const [hasChanged, setHasChanged] = useState(false)
  const [currentPage, setCurrentPage] = useState(0)
  const rowsPerPage = 10

  const [isEditMode, setIsEditMode] = useState(false)

  const userData = JSON.parse(localStorage.getItem("userData"))
  const serviceProviderId = userData?.service_provider_id

  // ** RTK Query
  const { data: faqData, isLoading: faqLoading, isError: faqError } = useGetFaqQuery({
    id: serviceProviderId,
    per_page: rowsPerPage,
    page: currentPage + 1,
    "x-lang": i18n.language
  })

  const [deleteFaq, { data: deleteData, status: deleteStatus, error: deleteError, isLoading: deleteLoading }] = useDeleteFaqMutation()
  const [showFaq, { isLoading: showLoading }] = useShowFaqMutation()

  // ** Toggle Sidebar & Delete Modal
  const toggleSidebar = () => setSidebarOpen(!sidebarOpen)
  const toggleDeleteModal = () => setDeleteModalOpen(!deleteModalOpen)

  // ** Handle Delete Alerts
  useEffect(() => {
    if (deleteStatus === 'fulfilled' && deleteData) {
      SuccessAlert({
        title: t('Success'),
        body: deleteData?.message || t('Deleted successfully', { ns: 'FAQ' }),
        position: 'top-left'
      })
    }
    if (deleteStatus === 'rejected') {
      ErrorAlert({
        title: t('Failed'),
        body: deleteError?.data?.message || t('Something went wrong'),
        button: t('Done')
      })
    }
  }, [deleteStatus])

  // ** Handle Show FAQ
  const handleOpenSidebar = async (faq = null) => {
    setSidebarOpen(true)
    setIsEditMode(!!faq)
    if (faq) {
      setEditFAQ(null)
      try {
        const result = await showFaq({ id: faq.id }).unwrap()
        if (result?.data) {
          setEditFAQ(result.data)
        }
      } catch (err) {
        ErrorAlert({
          title: t("Error"),
          body: t("Failed to fetch FAQ details", { ns: 'FAQ' }),
          button: t("Done")
        })
      }
    } else {
      setEditFAQ(null)
    }
  }

  const handleDeleteClick = (faq) => {
    setSelectedFAQ(faq)
    setDeleteModalOpen(true)
  }

  const handleConfirmDelete = async () => {
    if (!selectedFAQ) return
    await deleteFaq({ id: selectedFAQ.id }).unwrap()
    setDeleteModalOpen(false)
    setSelectedFAQ(null)
  }

  // ** Check if empty or error
  const isEmpty = !faqData?.data || faqData?.data.length === 0
  const isError = !!faqError

  const handlePagination = (page) => setCurrentPage(page.selected)

  const CustomPagination = () => {
    if (!faqData?.pagination_data) return null
    const { total, per_page } = faqData.pagination_data
    const pageCount = Math.ceil(total / per_page)
    if (pageCount <= 1) return null

    return (
      <ReactPaginate
        previousLabel=''
        nextLabel=''
        forcePage={currentPage}
        onPageChange={handlePagination}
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
        containerClassName='pagination react-paginate pagination-sm justify-content-end pe-1 mt-1'
      />
    )
  }

  return (
    <div style={{ marginTop: '30px' }}>
      <Row className='mb-2'>
        <Col className='d-flex justify-content-between align-items-center'>
          <h4>{t('Frequently Asked Questions', { ns: 'FAQ' })}</h4>
          <Button color="gradient-primary" className='d-flex gap-1 align-items-center' onClick={() => handleOpenSidebar()}>
            <span>{t("Add a new FAQ", { ns: 'FAQ' })}</span>
            <PlusCircle size={20} />
          </Button>
        </Col>
      </Row>

      {faqLoading ? (
        <PagesSpinner />
      ) : (isEmpty || isError) ? (
        <EmptyComponent
          type={isError ? 'error' : 'empty'}
          title={isError ? t('Error') : t('No Data')}
          body={isError ? t('Something went wrong while fetching FAQ', { ns: 'FAQ' }) : t('No FAQ added', { ns: 'FAQ' })}
        />
      ) : (
        <Card style={{ padding: '30px', background: skin == 'light' ? '#e4f3ec' : 'transparent' }} className={skin == 'light' ? 'shadow-none' : '' }>
          <UncontrolledAccordion className='accordion-margin mt-2'>
            <Row>
              {faqData?.data.map(item => (
                <Col xs='12' md='6' key={`${item.id}-${i18n.language}`}>
                  <AccordionItem>
                    <AccordionHeader tag='h2' targetId={item.id} className='d-flex justify-content-between align-items-center'>
                      <UncontrolledDropdown>
                        <DropdownToggle tag='span'>
                          <MoreVertical size={18} />
                        </DropdownToggle>
                        <DropdownMenu end>
                          <DropdownItem onClick={() => handleOpenSidebar(item)} className='w-100'>
                            <Edit size={14} className='me-50' />
                            <span className='align-middle'>{t('Edit')}</span>
                          </DropdownItem>
                          <DropdownItem onClick={() => handleDeleteClick(item)} className='w-100'>
                            <Trash size={14} className='me-50' />
                            <span className='align-middle'>{t('Remove')}</span>
                          </DropdownItem>
                        </DropdownMenu>
                      </UncontrolledDropdown>

                      <div style={{ flex: 1, overflow: 'hidden', marginLeft: '10px' }}>
                        <CardTitle tag='h6' style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', marginBottom: 0 }}>
                          {i18n.language === 'ar' ? item.question : item.question_en || item.question}
                        </CardTitle>
                      </div>
                    </AccordionHeader>

                    <AccordionBody accordionId={item.id}>
                      {i18n.language === 'ar' ? item.answer : item.answer_en || item.answer}
                    </AccordionBody>
                  </AccordionItem>
                </Col>
              ))}
            </Row>
          </UncontrolledAccordion>

          {/* Pagination */}
          <CustomPagination />
        </Card>
      )}

      {/* Delete Modal */}
      <DeleteModal isOpen={deleteModalOpen} toggle={toggleDeleteModal} onConfirm={handleConfirmDelete} item={selectedFAQ} deleteLoading={deleteLoading} />

      {/* Sidebar */}
      <SidebarFAQ
        open={sidebarOpen}
        toggleSidebar={toggleSidebar}
        title={isEditMode ? t('Edit FAQ', { ns: 'FAQ' }) : t('Add FAQ', { ns: 'FAQ' })}
        mode={isEditMode ? 'edit' : 'create'}
        defaultValues={editFAQ}
        setHasChanged={setHasChanged}
        showLoading={showLoading}
      />

    </div>
  )
}

export default Faqs
