// ** Reactstrap Imports
import { Card, Button, CardHeader, CardTitle, CardBody, Alert, Input, Label, Spinner, Modal, ModalHeader, ModalBody, ModalFooter, FormFeedback } from 'reactstrap'

// ** Styles
import '@styles/base/plugins/extensions/ext-component-sweet-alerts.scss'
import { Fragment, useMemo, useState } from 'react'
import { useDeleteAccountMutation } from '../../../redux/rtkQuery/admin'
import SuccessAlert from '../../components/handleStatusCode/success'
import ErrorAlert from '../../components/handleStatusCode/error'
import { t } from 'i18next'
import Validation from '../../../services/validationService'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

const DeleteAccount = () => {
  const [show, setShow] = useState(false)
  const [errors, setErrors] = useState({})
  const [phone, setPhone] = useState(null)
  const navigate = useNavigate()
  const { t, i18n } = useTranslation(['global', 'profile'])

  const [deleteAccount, { data, isLoading, error, status }] = useDeleteAccountMutation()

  const submit = () => {
    const body = new FormData()
    const validationErrors = Validation.validatePhone({ phone_number: phone })
    if (validationErrors) {
      setErrors(validationErrors)
      return
    }

    body.append('phone_number', phone)
    deleteAccount({ body })
  }

  useMemo(() => {
    if (status === 'fulfilled' && data) {
      SuccessAlert({
        title: t('Success'),
        body: data?.message || t('Your account has been deleted successfully.', { ns: 'profile' }),
        position: 'top-left'
      })
      navigate("/login");
    } else if (status === 'rejected') {
      ErrorAlert({
        title: t('Failed'),
        body: error?.data?.message || t('Something went wrong, please try again.', { ns: 'profile' }),
        button: t('OK')
      })
    }
  }, [status, error])

  return (
    <Fragment>
      <Card>
        <CardHeader className='border-bottom'>
          <CardTitle tag='h4'>{t('Delete Account', { ns: 'profile' })}</CardTitle>
        </CardHeader>
        <CardBody className='py-2 my-25'>
          <Alert color='danger'>
            <h4 className='alert-heading'>{t('Are you sure you want to delete this')}{i18n.language === 'ar' ? '؟' : '?'}</h4>
            <div className='alert-body fw-normal'>
              {t('Once confirmed, your account and all related information will be permanently deleted and cannot be restored.', { ns: 'profile' })}
            </div>
          </Alert>
          <div>
            <Button color='danger' onClick={() => setShow(!show)}>
              {isLoading ? <Spinner size={'sm'} /> : t('Delete Account', { ns: 'profile' })}
            </Button>
          </div>
        </CardBody>
      </Card>

      <Modal isOpen={show} toggle={() => setShow(!show)} className='modal-dialog-centered'>
        <ModalHeader toggle={() => setShow(!show)}>{t('Confirm Deletion', { ns: 'profile' })}</ModalHeader>
        <ModalBody>
          <div className='my-1'>
            <Label className='fw-bold fs-5' for='phone'>
              {t('Phone Number', { ns: 'profile' })}
            </Label>
            <Input
              type='tel'
              id='phone'
              value={phone}
              onChange={e => setPhone(e.target.value.replace(/(?!^\+)\D/g, '').slice(0, 13))}
              placeholder='+9639XXXXXXXX'
              invalid={!!errors['phone_number']}
            />
            {errors['phone_number'] && <FormFeedback>{errors['phone_number']}</FormFeedback>}
          </div>
        </ModalBody>
        <ModalFooter>
          <Button color='danger' onClick={() => submit()}>
            {t('Delete')}
          </Button>
          <Button color='secondary' onClick={() => setShow(false)}>
            {t('Cancel')}
          </Button>
        </ModalFooter>
      </Modal>
    </Fragment>
  )
}

export default DeleteAccount
