// ** React Imports
import { Modal, ModalHeader, ModalBody, ModalFooter, Button, Spinner } from 'reactstrap'
import { useTranslation } from 'react-i18next'

const DeleteModal = ({ isOpen, toggle, onConfirm, item, deleteLoading }) => {
  const { t, i18n } = useTranslation()

  return (
    <Modal isOpen={isOpen} toggle={toggle} centered>
      <ModalHeader toggle={toggle}>{t('Confirm Deletion')}</ModalHeader>
      <ModalBody>
        {t('Are you sure you want to delete this')}{i18n.language === 'ar' ? '؟' : '?'}
        <br />
        <strong>
          {item ? item.question : ''}
        </strong>
      </ModalBody>
      <ModalFooter>
        <Button color="secondary" onClick={toggle}>
          {t('Cancel')}
        </Button>

        <Button type='submit' color='danger' className='position-relative' onClick={onConfirm} disabled={deleteLoading}>
          {deleteLoading && (
            <Spinner
              color='white'
              size='sm'
              type='grow'
              className='position-absolute top-50 start-50 translate-middle'
            />
          )}
          <span className={deleteLoading ? 'invisible' : ''}>{t('Delete')}</span>
        </Button>
      </ModalFooter>
    </Modal>
  )
}

export default DeleteModal
