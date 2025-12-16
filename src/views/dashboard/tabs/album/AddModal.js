// ** React Imports
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import {
    Button, Input, Modal, ModalHeader, ModalBody,
    ModalFooter, Form, Row, Col, Label, Spinner
} from 'reactstrap'
import { PlusCircle } from 'react-feather'

import SuccessAlert from '../../../components/handleStatusCode/success'
import ErrorAlert from '../../../components/handleStatusCode/error'
import { useStoreAlbumMutation } from '../../../../redux/rtkQuery/album'

const AddAlbum = () => {
    const { t } = useTranslation(['global', 'myStoreProfile'])

    // ** states
    const [modalOpen, setModalOpen] = useState(false)
    const [albumDescription, setAlbumDescription] = useState('')
    const [images, setImages] = useState([])
    const [descriptions, setDescriptions] = useState([])
    const [errors, setErrors] = useState({})

    // ** RTK Mutation
    const [storeAlbum, { data, isLoading, status, error }] = useStoreAlbumMutation()

    // ** toggle modal
    const toggleModal = () => setModalOpen(!modalOpen)

    // ** handle images
    const handleImagesChange = (e) => {
        const files = Array.from(e.target.files)
        setImages(files)
        setDescriptions(files.map(() => ''))
        setErrors({})
    }

    // ** handle description for each image
    const handleDescriptionChange = (index, value) => {
        const newDesc = [...descriptions]
        newDesc[index] = value
        setDescriptions(newDesc)
    }

    // ** submit form
    const handleSubmit = async (e) => {
        e.preventDefault()

        if (!albumDescription.trim()) {
            setErrors({ albumDescription: t('Album description is required', { ns: 'myStoreProfile' }) })
            return
        }

        if (images.length === 0) {
            setErrors({ images: t('Please select at least one image', { ns: 'myStoreProfile' }) })
            return
        }

        const formData = new FormData()
        formData.append('description', albumDescription)

        images.forEach((img, i) => {
            formData.append(`media[${i}][image]`, img)
            formData.append(`media[${i}][description]`, descriptions[i] || '')
        })

        try {
            await storeAlbum(formData)
        } catch (err) {
            console.error('Error while creating album:', err)
        }
    }


    // ** handle response
    useEffect(() => {
        if (status === 'fulfilled' && data) {
            SuccessAlert({
                title: t('Success'),
                body: data?.message || t('Album added successfully!'),
                position: 'top-left'
            })

            setAlbumDescription('')
            setImages([])
            setDescriptions([])
            setErrors({})
            setModalOpen(false)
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
        <>
            <div className='d-flex justify-content-md-between align-items-center justify-content-end mb-2'>
                <h4 className='d-md-flex d-none'>{t('Our Photo Gallery', { ns: 'myStoreProfile' })}</h4>
                <Button color="primary" className='d-flex gap-1 align-items-center' onClick={toggleModal}>
                    <span>{t("Add a new Image", { ns: 'myStoreProfile' })}</span>
                    <PlusCircle size={20} />
                </Button>
            </div>

            <Modal isOpen={modalOpen} toggle={toggleModal} className='modal-dialog-centered'>
                <ModalHeader toggle={toggleModal}>{t('Add New Images', { ns: 'myStoreProfile' })}</ModalHeader>
                <Form onSubmit={handleSubmit}>
                    <ModalBody>
                        <Row>
                            <Col xs="12" className="mb-1">
                                <Label>{t('Album Description', { ns: 'myStoreProfile' })}</Label>
                                <Input
                                    type="textarea"
                                    value={albumDescription}
                                    onChange={(e) => setAlbumDescription(e.target.value)}
                                    placeholder={t('Enter a description for the album', { ns: 'myStoreProfile' })}
                                    rows={3}
                                />
                            </Col>

                            <Col xs="12" className="mb-1">
                                <Label>{t('Select Images (max 10)', { ns: 'myStoreProfile' })}</Label>
                                <Input
                                    type="file"
                                    accept="image/*"
                                    multiple
                                    onChange={handleImagesChange}
                                />
                            </Col>

                            {images.map((img, i) => (
                                <Col xs="12" className="mb-1" key={i}>
                                    <Label>{t(`Description for image ${i + 1}`, { ns: 'myStoreProfile' })}</Label>
                                    <Input
                                        type="text"
                                        value={descriptions[i]}
                                        onChange={(e) => handleDescriptionChange(i, e.target.value)}
                                        placeholder={t('Optional description', { ns: 'myStoreProfile' })}
                                    />
                                </Col>
                            ))}
                        </Row>
                    </ModalBody>

                    <ModalFooter className="d-flex justify-content-end gap-1">
                        <Button type="submit" color="primary" className="position-relative" disabled={isLoading}>
                            {isLoading && (
                                <Spinner
                                    color="white"
                                    size="sm"
                                    type="grow"
                                    className="position-absolute top-50 start-50 translate-middle"
                                />
                            )}
                            <span className={isLoading ? 'invisible' : ''}>{t('Submit')}</span>
                        </Button>
                        <Button color="secondary" onClick={toggleModal}>{t('Cancel')}</Button>
                    </ModalFooter>
                </Form>
            </Modal>
        </>
    )
}

export default AddAlbum
