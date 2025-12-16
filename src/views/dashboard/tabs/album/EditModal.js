import React, { useEffect, useState } from 'react';
import {
    Button, Input, Modal, ModalHeader, ModalBody,
    ModalFooter, Form, Row, Col, Label, Spinner
} from 'reactstrap';
import { useTranslation } from 'react-i18next';
import { useUpdateAlbumMutation } from '../../../../redux/rtkQuery/album';
import SuccessAlert from '../../../components/handleStatusCode/success';
import ErrorAlert from '../../../components/handleStatusCode/error';
import { X } from 'react-feather'; 

const EditModal = ({ isOpen, toggle, img }) => {
    const { t } = useTranslation(['global', 'myStoreProfile']);

    const [description, setDescription] = useState('');
    const [existingMedia, setExistingMedia] = useState([]);
    const [newImages, setNewImages] = useState([]);
    const [newDescriptions, setNewDescriptions] = useState([]);
    const [deletedMedia, setDeletedMedia] = useState([]);

    const [updateAlbum, { isLoading, status, data, error }] = useUpdateAlbumMutation();

    useEffect(() => {
        if (img) {
            setDescription(img.description || '');
            setExistingMedia(img.media || []);
            setDeletedMedia([]);
        }
    }, [img]);

    const handleNewImages = (e) => {
        const files = Array.from(e.target.files);
        setNewImages(files);
        setNewDescriptions(files.map(() => ''));
    };

    const handleNewDescriptionChange = (index, value) => {
        const updated = [...newDescriptions];
        updated[index] = value;
        setNewDescriptions(updated);
    };

    const handleExistingDescriptionChange = (id, value) => {
        setExistingMedia(prev =>
            prev.map(media =>
                media.id === id ? { ...media, description: value } : media
            )
        );
    };

    const toggleMarkForDelete = (id) => {
        setDeletedMedia(prev =>
            prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
        );
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append('_method', 'PUT');
        formData.append('description', description);

        newImages.forEach((img, i) => {
            formData.append(`media[${i}][image]`, img);
            formData.append(`media[${i}][description]`, newDescriptions[i] || '');
        });

        deletedMedia.forEach(id => {
            formData.append('deleted_media[]', id);
        });

        existingMedia.forEach((m, i) => {
            if (!deletedMedia.includes(m.id)) {
                formData.append(`description_list[${i}][id]`, m.id);
                formData.append(`description_list[${i}][description]`, m.description || '');
            }
        });

        try {
            await updateAlbum({ id: img.id, formData }).unwrap();
        } catch (err) {
            console.error('Error updating album:', err);
        }
    };

    useEffect(() => {
        if (status === 'fulfilled') {
            SuccessAlert({ title: t('Success'), body: data?.message || t('Album updated successfully!', { ns: 'myStoreProfile' }) });
            toggle();
        }
        if (status === 'rejected' && error) {
            ErrorAlert({ title: t('Error'), body: error?.data?.message || t('Something went wrong' , { ns: 'myStoreProfile' }) });
        }
    }, [status, data]);

    return (
        <Modal isOpen={isOpen} toggle={toggle} className='modal-dialog-centered'>
            <ModalHeader toggle={toggle}>{t('Edit Album', { ns: 'myStoreProfile' })}</ModalHeader>
            <Form onSubmit={handleSubmit}>
                <ModalBody>
                    <Row>
                        <Col xs="12" className="mb-1">
                            <Label>{t('Album Description', { ns: 'myStoreProfile' })}</Label>
                            <Input
                                type="textarea"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                rows={3}
                            />
                        </Col>

                        {existingMedia.map(m => (
                            <Col xs="12" className="mb-2 d-flex align-items-center gap-2" key={m.id}>
                                <div className="position-relative" style={{ width: 120, flexShrink: 0 }}>
                                    <img
                                        src={m.url}
                                        alt="existing"
                                        style={{
                                            width: '100%',
                                            height: '100px',
                                            objectFit: 'cover',
                                            borderRadius: '8px',
                                            opacity: deletedMedia.includes(m.id) ? 0.5 : 1
                                        }}
                                    />
                                    <Button
                                        color={deletedMedia.includes(m.id) ? 'danger' : 'secondary'}
                                        size="sm"
                                        className="position-absolute"
                                        style={{ top: 5, right: 5, padding: '2px 2px', borderRadius: '50%' }}
                                        onClick={() => toggleMarkForDelete(m.id)}
                                    >
                                        <X size={14} />
                                    </Button>
                                </div>
                                <Input
                                    type="text"
                                    value={m.description || ''}
                                    placeholder={t('Description')}
                                    onChange={(e) => handleExistingDescriptionChange(m.id, e.target.value)}
                                    disabled={deletedMedia.includes(m.id)}
                                />
                            </Col>
                        ))}

                        <Col xs="12" className="mb-1">
                            <Label>{t('Add New Images', { ns: 'myStoreProfile' })}</Label>
                            <Input type="file" multiple onChange={handleNewImages} />
                        </Col>

                        {newImages.map((img, i) => (
                            <Col xs="12" className="mb-1" key={i}>
                                <Label>{t(`Description for new image ${i + 1}`, { ns: 'myStoreProfile' })}</Label>
                                <Input
                                    type="text"
                                    value={newDescriptions[i]}
                                    onChange={(e) => handleNewDescriptionChange(i, e.target.value)}
                                />
                            </Col>
                        ))}
                    </Row>
                </ModalBody>

                <ModalFooter>
                    <Button type="submit" color="primary" disabled={isLoading}>
                        {isLoading ? <Spinner size="sm" /> : t('Update')}
                    </Button>
                    <Button color="secondary" onClick={toggle}>{t('Cancel')}</Button>
                </ModalFooter>
            </Form>
        </Modal>
    );
};

export default EditModal;
