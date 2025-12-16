import React, { useState } from 'react';
import { Button, Modal, ModalHeader, ModalBody, ModalFooter, Spinner } from 'reactstrap';
import { useTranslation } from 'react-i18next';
import { useDeleteMenuMutation } from '../../redux/rtkQuery/menu';
import SuccessAlert from '../components/handleStatusCode/success';
import ErrorAlert from '../components/handleStatusCode/error';

const DeleteModal = ({ modalOpen, toggleModal, menuItem }) => {
    const { t } = useTranslation(['global', 'menu']);
    const [deleteMenu] = useDeleteMenuMutation();
    const [isDeleting, setIsDeleting] = useState(false);

    const handleDelete = async () => {
        if (!menuItem) return;

        setIsDeleting(true);
        try {
            const response = await deleteMenu({ media: [menuItem.id] }).unwrap();

            SuccessAlert({
                title: t('Success'),
                body: response?.message || t('Menu item deleted successfully', { ns: 'menu' }),
                position: 'top-left'
            });
            toggleModal();

        } catch (err) {
            ErrorAlert({
                title: t('Error'),
                body: err?.data?.message || t('Something went wrong'),
                button: t('Done')
            });
        } finally {
            setIsDeleting(false);
        }
    };

    return (
        <Modal isOpen={modalOpen} toggle={toggleModal} className='modal-dialog-centered'>
            <ModalHeader toggle={toggleModal}>{t('Confirm Delete')}</ModalHeader>
            <ModalBody>
                {t('Are you sure you want to delete this menu item?', { ns: 'menu' })}
                <div className="fw-bold mt-2">{menuItem?.type === 'Image' ? 'Image' : 'PDF'}</div>
            </ModalBody>
            <ModalFooter className="d-flex justify-content-end gap-1">
                <Button color="danger" onClick={handleDelete} disabled={isDeleting} className="position-relative">
                    {isDeleting && (
                        <Spinner
                            color="white"
                            size="sm"
                            type="grow"
                            className="position-absolute top-50 start-50 translate-middle"
                        />
                    )}
                    <span className={isDeleting ? 'invisible' : ''}>{t('Delete')}</span>
                </Button>
                <Button color="secondary" onClick={toggleModal}>{t('Cancel')}</Button>
            </ModalFooter>
        </Modal>
    );
};

export default DeleteModal;
