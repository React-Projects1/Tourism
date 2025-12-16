import React, { useEffect } from 'react'
import {
    Modal,
    ModalHeader,
    ModalBody,
    ModalFooter,
    Button,
    Spinner
} from 'reactstrap'
import { useTranslation } from 'react-i18next'
import { useDeleteCustomerServiceMutation } from '../../redux/rtkQuery/customerService'
import SuccessAlert from '../components/handleStatusCode/success'
import ErrorAlert from '../components/handleStatusCode/error'

const DeleteModal = ({ modalOpen, toggleModal, item }) => {
    const { t, i18n } = useTranslation(['global', 'customerService'])

    const [
        deleteCustomerService,
        {
            isLoading,
            isSuccess,
            isError,
            data,
            error
        }
    ] = useDeleteCustomerServiceMutation()

    const handleConfirmDelete = async () => {
        if (!item?.id) return
        await deleteCustomerService(item.id)
    }

    useEffect(() => {
        if (isSuccess && data) {
            SuccessAlert({
                title: t('Success'),
                body: data?.message || t('Deleted successfully'),
                position: 'top-left'
            })
            toggleModal(null)
        }

        if (isError && error) {
            ErrorAlert({
                title: t('Error'),
                body: error?.data?.message || t('Something went wrong'),
                button: t('Done')
            })
        }
    }, [isSuccess, isError])

    return (
        <Modal isOpen={modalOpen} toggle={() => toggleModal(null)} centered>
            <ModalHeader toggle={() => toggleModal(null)}>
                {t('Confirm Delete')}
            </ModalHeader>

            <ModalBody>
                {t('Are you sure you want to delete this')}
                {i18n.language === 'ar' ? '؟' : '?'}
            </ModalBody>

            <ModalFooter className="d-flex justify-content-end gap-1">
                <Button
                    color="danger"
                    onClick={handleConfirmDelete}
                    disabled={isLoading}
                    className="position-relative"
                >
                    {isLoading && (
                        <Spinner
                            color="white"
                            size="sm"
                            type="grow"
                            className="position-absolute top-50 start-50 translate-middle"
                        />
                    )}
                    <span className={isLoading ? 'invisible' : ''}>
                        {t('Delete')}
                    </span>
                </Button>

                <Button color="secondary" onClick={() => toggleModal(null)} disabled={isLoading}>
                    {t('Cancel')}
                </Button>
            </ModalFooter>
        </Modal>
    )
}

export default DeleteModal
