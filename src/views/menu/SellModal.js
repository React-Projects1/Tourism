import React, { useEffect } from 'react'
import { Button, Modal, ModalHeader, ModalBody, ModalFooter, Spinner } from 'reactstrap'
import { useTranslation } from 'react-i18next'
import SuccessAlert from '../components/handleStatusCode/success'
import ErrorAlert from '../components/handleStatusCode/error'
import { useSellProductMutation } from '../../redux/rtkQuery/products'

const SellModal = ({ modalOpen, toggleModal, product }) => {
    const { t } = useTranslation(['global', 'menu']);
    const [sellProduct, { data, isLoading, status, error }] = useSellProductMutation()

    // ** handle sell button
    const handleSell = async () => {
        if (!product) return
        await sellProduct(product.id)
    }

    // ** handle response using useEffect
    useEffect(() => {
        if (status === 'fulfilled' && data) {
            SuccessAlert({
                title: t('Success'),
                body: data?.message || t('Product marked as sold successfully', { ns: 'menu' }),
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
    }, [status, data, error])

    return (
        <Modal isOpen={modalOpen} toggle={toggleModal} className='modal-dialog-centered'>
            <ModalHeader toggle={toggleModal}>{t('Confirm Sell', { ns: 'menu' })}</ModalHeader>
            <ModalBody>
                {t('Are you sure you want to mark this product as sold?', { ns: 'menu' })}
                <div className="fw-bold mt-1">{product?.name}</div>
            </ModalBody>
            <ModalFooter className="d-flex justify-content-end gap-1">
                <Button color="primary" onClick={handleSell} disabled={isLoading} className="position-relative">
                    {isLoading && (
                        <Spinner
                            color="white"
                            size="sm"
                            type="grow"
                            className="position-absolute top-50 start-50 translate-middle"
                        />
                    )}
                    <span className={isLoading ? 'invisible' : ''}>{t('Sell', { ns: 'menu' })}</span>
                </Button>
                <Button color="secondary" onClick={toggleModal}>{t('Cancel')}</Button>
            </ModalFooter>
        </Modal>
    )
}

export default SellModal
