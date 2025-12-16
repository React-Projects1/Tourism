import React, { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import {
  Row, Col, Card, CardHeader, CardBody, CardTitle,
  Modal, ModalHeader, ModalBody, ModalFooter,
  Button, Input, FormFeedback, Spinner,
  UncontrolledButtonDropdown,
  DropdownToggle,
  DropdownMenu,
  DropdownItem
} from 'reactstrap'
import { Trash2, Edit, PlusCircle } from 'react-feather'
import CreatableSelect from 'react-select/creatable'

// ** RTK Query
import {
  useGetContactsQuery,
  useStoreContactMutation,
  useUpdateContactMutation,
  useDeleteContactMutation,
  useGetTypesMutation
} from '../../../redux/rtkQuery/statics-pages/contact'

// ** Components
import SuccessAlert from '../../components/handleStatusCode/success'
import ErrorAlert from '../../components/handleStatusCode/error'
import PagesSpinner from '../../../@core/components/spinner/Fallback-spinner'
import EmptyComponent from '../../components/empty'

// ** Services
import Validation from '../../../services/validationService'

const ContactUs = () => {
  const { t, i18n } = useTranslation(['global', 'contact']);

  const userData = JSON.parse(localStorage.getItem("userData"))
  const serviceProviderId = userData?.service_provider_id

  // ** RTK Hooks
  const { data: contactData, isLoading: contactLoading, error: contactError } =
    useGetContactsQuery(serviceProviderId, { skip: !serviceProviderId })

  const [storeContact, { isLoading: storing, status: storeStatus, error: storeError, data: storeResponse }] = useStoreContactMutation()
  const [updateContact, { isLoading: updating, status: updateStatus, error: updateError, data: updateResponse }] = useUpdateContactMutation()
  const [deleteContact, { isLoading: deleteLoading, status: deleteStatus, error: deleteError, data: deleteResponse }] = useDeleteContactMutation()
  const [getTypes, { data: typeData, isLoading: typeLoading }] = useGetTypesMutation()

  // ** State
  const [groupedData, setGroupedData] = useState({})
  const [modalOpen, setModalOpen] = useState(false)
  const [selectedType, setSelectedType] = useState('')
  const [currentItem, setCurrentItem] = useState(null)
  const [newValue, setNewValue] = useState('')
  const [deletingId, setDeletingId] = useState(null)
  const [validationError, setValidationError] = useState('')

  // ** Fetch Types
  useEffect(() => { getTypes() }, [])

  // ** Group Contacts
  useEffect(() => {
    if (contactData) {
      const grouped = contactData.data.reduce((acc, item) => {
        if (!acc[item.type]) acc[item.type] = []
        acc[item.type].push(item)
        return acc
      }, {})
      setGroupedData(grouped)
    }
  }, [contactData])

  // ** Handle Alerts - Store
  useEffect(() => {
    if (storeStatus === 'fulfilled' && storeResponse) {
      SuccessAlert({
        title: t("Success"),
        body: storeResponse?.message || t("Value saved successfully", { ns: 'contact' }),
        position: 'top-left'
      })
    }
    if (storeStatus === 'rejected') {
      ErrorAlert({
        title: t("Failed"),
        body: storeError?.data?.message || t("Something went wrong"),
        button: t("Done")
      })
    }
  }, [storeStatus])

  // ** Handle Alerts - Update
  useEffect(() => {
    if (updateStatus === 'fulfilled' && updateResponse) {
      SuccessAlert({
        title: t("Success"),
        body: updateResponse?.message || t("Value updated successfully", { ns: 'contact' }),
        position: 'top-left'
      })
    }
    if (updateStatus === 'rejected') {
      ErrorAlert({
        title: t("Failed"), body: updateError?.data?.message || t("Something went wrong"),
        button: t("Done")
      })
    }
  }, [updateStatus])

  // ** Handle Alerts - Delete
  useEffect(() => {
    if (deleteStatus === 'fulfilled' && deleteResponse) {
      SuccessAlert({
        title: t("Success"),
        body: deleteResponse?.message || t("Value deleted successfully", { ns: 'contact' }),
        position: 'top-left'
      })
    }
    if (deleteStatus === 'rejected') {
      ErrorAlert({
        title: t("Failed"),
        body: deleteError?.data?.message || t("Something went wrong"),
        button: t("Done")
      })
    }
  }, [deleteStatus])

  // ** Modal Handlers
  const openModal = (type, item = null) => {
    setSelectedType(type)
    setCurrentItem(item)
    setNewValue(item ? item.value : '')
    setValidationError('')
    setModalOpen(true)
  }

  const handleSubmit = async () => {
    if (!newValue) { setValidationError(t('Please enter a value first!', { ns: 'contact' })); return }

    let validationErrors = false
    const typeLower = selectedType.toLowerCase()
    if (typeLower.includes('phone')) validationErrors = Validation.validatePhone({ phone_number: newValue })
    else if (typeLower.includes('email')) validationErrors = Validation.validateEmail({ email: newValue })
    else if (typeLower.includes('link') || typeLower.includes('website')) validationErrors = Validation.validateLink({ link: newValue })
    else validationErrors = Validation.validateField({ field: newValue })

    if (validationErrors) { setValidationError(Object.values(validationErrors)[0]); return }

    setValidationError('')
    const formData = new URLSearchParams()
    formData.append('type', selectedType)
    formData.append('value', newValue)

    if (currentItem) await updateContact({ id: currentItem.id, body: formData })
    else await storeContact({ body: formData })

    setModalOpen(false)
    setNewValue('')
    setCurrentItem(null)
  }

  const handleDelete = async (item) => {
    setDeletingId(item.id)
    await deleteContact({ id: item.id })
    setDeletingId(null)
  }

  if (contactLoading || typeLoading) return <PagesSpinner />

  // ** Check if empty or error
  const isEmpty = !contactData?.data || contactData?.data.length === 0
  const isError = !!contactError

  return (
    <>
      <Row className='mb-2'>
        <Col className='d-flex justify-content-between align-items-center'>
          <h4>{t('Contact & Social', { ns: 'contact' })}</h4>
          {/* <CreatableSelect
            options={typeData?.data?.map(type => ({ value: type, label: type.replace(/-/g, ' ') }))}
            className='react-select text-start'
            classNamePrefix='select'
            placeholder={t("Add a new type")}
            onChange={(option) => option && openModal(option.value)}
            styles={{ container: (p) => ({ ...p, width: '170px' }), control: (p) => ({ ...p, minWidth: '170px' }) }}
          /> */}

          <UncontrolledButtonDropdown >
            <DropdownToggle color="primary" caret >
              <span className='me-1'>{t("Add a new type", { ns: 'contact' })}</span>
            </DropdownToggle>
            <DropdownMenu style={{ maxHeight: '250px', overflowY: 'auto' }} className='custom-scroll'>
              {typeData?.data?.map((type, index) => (
                <DropdownItem
                  key={index}
                  onClick={(e) => {
                    e.preventDefault()
                    openModal(type)
                  }}
                  className='w-100'
                >
                  {t(type.toLowerCase().replace(/-/g, " "), { ns: 'contact' })}
                </DropdownItem>
              ))}
            </DropdownMenu>
          </UncontrolledButtonDropdown>

        </Col>
      </Row>

      {(isEmpty || isError) ? (
        <EmptyComponent
          type={isError ? 'error' : 'empty'}
          title={isError ? t('Error') : t('No Data')}
          body={isError ? t('Something went wrong while fetching contacts', { ns: 'contact' }) : t('No Contact added', { ns: 'contact' })}
        />
      ) : (
        <Row className='match-height'>
          {Object.entries(groupedData).map(([type, items], idx) => (
            <Col xs='12' md="6" key={idx}>
              <Card style={{ width: "100%", boxShadow: "0 8px 10px rgba(0,0,0,0.2)", borderRadius: "5px", padding: "5px", borderRight: "10px solid #268457" }}>
                <CardHeader className="d-flex justify-content-between align-items-center">
                  <CardTitle className="text-capitalize p-0" style={{ color: "#268457" }}>{`● ${t(type.replace('-', ' '), { ns: 'contact' })}`}</CardTitle>
                  <PlusCircle size={18} style={{ color: "#268457", cursor: "pointer" }} onClick={() => openModal(type)} />
                </CardHeader>
                <CardBody style={{ height: '180px' }}>
                  <div className="custom-scroll pe-1">
                    {items.map(item => (
                      <div key={item.id} className="d-flex align-items-center gap-1 mb-2">
                        <Input type="text" value={item.value} readOnly />
                        <div className="d-flex align-items-center gap-1">
                          <Edit style={{ cursor: 'pointer', width: '18px', height: '18px' }} className='text-primary' onClick={() => openModal(type, item)} />
                          {deletingId === item.id
                            ? <Spinner size="sm" />
                            : <Trash2 style={{ cursor: 'pointer', width: '18px', height: '18px' }} className='text-danger' onClick={() => handleDelete(item)} />}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardBody>
              </Card>
            </Col>
          ))}
        </Row>
      )}

      <Modal isOpen={modalOpen} toggle={() => setModalOpen(!modalOpen)}>
        <ModalHeader toggle={() => setModalOpen(false)}>
          {currentItem ? t("Edit") : t("Add", { ns: 'contact' })} {t(selectedType.charAt(0).toUpperCase() + selectedType.slice(1).toLowerCase().replace(/-/g, ' ') , { ns: 'contact' })}

        </ModalHeader>
        <ModalBody>
          <Input
            type="text"
            placeholder={`${t('Enter', { ns: 'contact' })}`}
            value={newValue}
            invalid={!!validationError}
            onChange={(e) => {
              const typeLower = selectedType.toLowerCase();
              let val = e.target.value;

              if (typeLower.includes('phone')) {
                if (!/^\+?\d*$/.test(val)) return;

                const numbersOnly = val.replace('+', '');
                if (numbersOnly.length > 12) return;

                setNewValue(val);
              } else {
                setNewValue(val);
              }
            }}
          />
          {validationError && <FormFeedback>{validationError}</FormFeedback>}
        </ModalBody>
        <ModalFooter>
          <Button color="secondary" onClick={() => setModalOpen(false)}>{t("Cancel")}</Button>
          <Button
            type='submit'
            className='me-1 px-2 position-relative'
            color='primary'
            onClick={handleSubmit}
            disabled={storing || updating}
          >
            {(storing || updating) && (
              <Spinner
                color='white'
                size='sm'
                type='grow'
                className='position-absolute top-50 start-50 translate-middle'
              />
            )}
            <span className={(storing || updating) ? 'invisible' : ''}>{t('Submit')}</span>
          </Button>
        </ModalFooter>
      </Modal>
    </>
  )
}

export default ContactUs
