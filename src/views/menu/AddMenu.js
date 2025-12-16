// ** React Imports
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import {
    Button, Input, Modal, ModalHeader, ModalBody,
    ModalFooter, Form, Row, Col, Label, Spinner
} from 'reactstrap'
import { PlusCircle } from 'react-feather'

import SuccessAlert from '../components/handleStatusCode/success'
import ErrorAlert from '../components/handleStatusCode/error'
import { useStoreMenuMutation } from '../../redux/rtkQuery/menu'
import Validation from '../../services/validationService'

const AddMenu = () => {
    const { t } = useTranslation(['global', 'menu']);

    // ** states
    const [modalOpen, setModalOpen] = useState(false)
    const [pdf, setPdf] = useState(null)
    const [images, setImages] = useState([])
    const [errors, setErrors] = useState({})

    // ** RTK Mutation
    const [storeMenu, { data, isLoading, status, error }] = useStoreMenuMutation()

    // ** toggle modal
    const toggleModal = () => setModalOpen(!modalOpen)

    // ** handle pdf
    const handlePdfChange = (e) => {
        setPdf(e.target.files[0])
        setErrors(prev => ({ ...prev, pdf: null }))
    }

    // ** handle images
    const handleImagesChange = (e) => {
        const files = Array.from(e.target.files)
        setImages(files)
        setErrors(prev => ({ ...prev, images: null }))
    }

    // ** submit form
    const handleSubmit = async (e) => {
        e.preventDefault()

        let validationErrors = {}

        //  validate pdf 
        if (pdf) {
            const pdfMaxSize = 5 * 1024 * 1024
            if (pdf.size > pdfMaxSize) {
                validationErrors.pdf = t('PDF size must not exceed 5MB!')
            }
        }

        //  validate images
        if (images.length === 0) {
            validationErrors.images = t('Please upload at least one image!')
        } else if (images.length > 10) {
            validationErrors.images = t('You can upload max 10 images!')
        } else {
            images.forEach((img, i) => {
                const imgError = Validation.validateImage(img)
                if (imgError) {
                    validationErrors[`images_${i}`] = imgError.image
                }
            })
        }

        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors)
            return
        }

        //  build formData
        const fd = new FormData()
        if (pdf) fd.append('pdf', pdf)
        images.forEach(img => {
            fd.append('images[]', img)
        })

        try {
            await storeMenu({ body: fd })
        } catch (err) {
            console.error('Error while creating menu:', err)
        }
    }

    // ** handle response
    useEffect(() => {
        if (status === 'fulfilled' && data) {
            SuccessAlert({
                title: t('Success'),
                body: data?.message || t('Menu added successfully!'),
                position: 'top-left'
            })

            setPdf(null)
            setImages([])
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
    }, [status, data])

    return (
        <>
            <div className='d-flex justify-content-between align-items-center mb-2'>
                <h4>{t('Our Menu', { ns: 'menu' })}</h4>
                <Button color="gradient-primary" className='d-flex gap-1 align-items-center' onClick={toggleModal}>
                    <span>{t("Add a new Menu", { ns: 'menu' })}</span>
                    <PlusCircle size={20} />
                </Button>
            </div>

            <Modal isOpen={modalOpen} toggle={toggleModal} className='modal-dialog-centered'>
                <ModalHeader toggle={toggleModal}>{t('Add a new Menu', { ns: 'menu' })}</ModalHeader>
                <Form onSubmit={handleSubmit}>
                    <ModalBody>
                        <Row className="g-1">
                            <Col xs="12">
                                <Label for="pdf">{t('Upload PDF (optional)')}</Label>
                                <Input
                                    type="file"
                                    id="pdf"
                                    accept=".pdf"
                                    onChange={handlePdfChange}
                                    invalid={!!errors.pdf}
                                />
                                {errors.pdf && <div className="text-danger small">{errors.pdf}</div>}
                            </Col>

                            <Col xs="12">
                                <Label for="images">{t('Upload Images (max 10)')}</Label>
                                <Input
                                    type="file"
                                    id="images"
                                    accept="image/*"
                                    multiple
                                    onChange={handleImagesChange}
                                    invalid={!!errors.images}
                                />
                                {errors.images && <div className="text-danger small">{errors.images}</div>}
                                {Object.keys(errors)
                                    .filter(key => key.startsWith('images_'))
                                    .map(key => (
                                        <div key={key} className="text-danger small">{errors[key]}</div>
                                    ))
                                }
                            </Col>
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

export default AddMenu
