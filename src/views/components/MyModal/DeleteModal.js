import React, { useEffect } from 'react'
import { Button, Modal, ModalHeader, ModalBody, ModalFooter, Spinner } from 'reactstrap'
import { useTranslation } from 'react-i18next'
import SuccessAlert from '../handleStatusCode/success'
import ErrorAlert from '../handleStatusCode/error'


const DeleteModal = ({
    modalOpen,
    toggleModal,
    item,
    onDelete,
    isLoading,
    status,
    data,
    error,
    entityName
}) => {
    const { t, i18n } = useTranslation()

    const handleDelete = async () => {
        if (!item) return
        await onDelete(item.id)
    }

    useEffect(() => {
        if (status === 'fulfilled' && data) {
            SuccessAlert({
                title: t('Success'),
                body: data?.message || t(`${entityName} deleted successfully`),
                position: 'top-left'
            })
            toggleModal()
        }

        if (status === 'rejected' && error) {
            ErrorAlert({
                title: t('Error'),
                body: error?.data?.message || t('Something went wrong'),
                button: t('Done')
            })
        }
    }, [status, data])

    return (
        <Modal isOpen={modalOpen} toggle={toggleModal} className='modal-dialog-centered'>
            <ModalHeader toggle={toggleModal}>{t('Confirm Delete')}</ModalHeader>
            <ModalBody>
                {t('Are you sure you want to delete this')}{i18n.language === 'ar' ? '؟' : '?'}
                <div className="fw-bold mt-1">{item?.name}</div>
            </ModalBody>
            <ModalFooter className="d-flex justify-content-end gap-1">
                <Button color="danger" onClick={handleDelete} disabled={isLoading} className="position-relative">
                    {isLoading && (
                        <Spinner
                            color="white"
                            size="sm"
                            type="grow"
                            className="position-absolute top-50 start-50 translate-middle"
                        />
                    )}
                    <span className={isLoading ? 'invisible' : ''}>{t('Delete')}</span>
                </Button>
                <Button color="secondary" onClick={toggleModal}>{t('Cancel')}</Button>
            </ModalFooter>
        </Modal>
    )
}

export default DeleteModal
