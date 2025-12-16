import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import {
    Button, Input, Modal, ModalHeader, ModalBody,
    ModalFooter, Form, Row, Col, Label, Spinner
} from 'reactstrap'
import SuccessAlert from '../components/handleStatusCode/success'
import ErrorAlert from '../components/handleStatusCode/error'
import { useUpdateServiceMutation } from '../../redux/rtkQuery/services'
import Validation from '../../services/validationService'

const EditServiceModal = ({ isOpen, toggle, service }) => {
    const { t } = useTranslation(['global', 'services'])

    // ** state
    const [imageFile, setImageFile] = useState(null)
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        is_active: false
    })
    const [errors, setErrors] = useState({})

    // ** RTK Mutation
    const [updateService, { data, isLoading, status, error }] = useUpdateServiceMutation()

    // ** fill form when service changes
    useEffect(() => {
        if (service) {
            setFormData({
                name: service.name || '',
                description: service.description_encoded || '',
                is_active: service.is_active ? true : false
            })
            setImageFile(null)
            setErrors({})
        }
    }, [service])

    // ** handle input fields
    const handleInputChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
        setErrors(prev => ({ ...prev, [name]: null }))
    }

    const handleCheckboxChange = (e) => {
        setFormData(prev => ({ ...prev, is_active: e.target.checked }))
    }

    const handleImageChange = (e) => {
        setImageFile(e.target.files[0])
        setErrors(prev => ({ ...prev, image: null }))
    }

    // ** submit form
    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!service) return

        let validationErrors = {}

        // name validation
        const nameErrors = Validation.validateName({ name: formData.name })
        if (nameErrors) validationErrors = { ...validationErrors, ...nameErrors }

        // description validation
        const descErrors = Validation.validateDescription({ description: formData.description })
        if (descErrors) validationErrors = { ...validationErrors, ...descErrors }

        if (imageFile) {
            const imgErrors = Validation.validateImage(imageFile)
            if (imgErrors) validationErrors = { ...validationErrors, ...imgErrors }
        }
    
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors)
            return
        }
     
        const fd = new FormData()
        fd.append('_method', 'PUT')
        fd.append('name', formData.name)
        fd.append('description', formData.description)
        fd.append('is_active', formData.is_active ? '1' : '0')
        if (imageFile) fd.append('image', imageFile)

        try {
            await updateService({ id: service.id, formData: fd })
        } catch (err) {
            console.error('Update error:', err)
        }
    }

    // ** handle response
    useEffect(() => {
        if (status === 'fulfilled' && data) {
            SuccessAlert({
                title: t('Success'),
                body: data?.message || t('Service updated successfully', { ns: 'services' }),
                position: 'top-left'
            })
            toggle()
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
        <Modal isOpen={isOpen} toggle={toggle} className='modal-dialog-centered'>
            <ModalHeader toggle={toggle}>{t('Edit Service', { ns: 'services' })}</ModalHeader>
            <Form onSubmit={handleSubmit}>
                <ModalBody>
                    <Row className="g-1">
                        <Col xs="12">
                            <Label for="name">{t('Service Name', { ns: 'services' })}</Label>
                            <Input
                                id="name"
                                name="name"
                                placeholder={t('Enter service name', { ns: 'services' })}
                                value={formData.name}
                                onChange={handleInputChange}
                                invalid={!!errors.name}
                            />
                            {errors.name && <div className="text-danger small">{errors.name}</div>}
                        </Col>

                        <Col xs="12">
                            <Label for="image">{t('Image')}</Label>
                            <Input
                                type="file"
                                id="image"
                                accept="image/*"
                                onChange={handleImageChange}
                                invalid={!!errors.image}
                            />
                            {errors.image && <div className="text-danger small">{errors.image}</div>}
                        </Col>

                        <Col xs="12">
                            <Label for="description">{t('Description')}</Label>
                            <Input
                                type="textarea"
                                id="description"
                                name="description"
                                placeholder={t('Enter description')}
                                value={formData.description}
                                onChange={handleInputChange}
                                style={{ minHeight: '100px' }}
                                invalid={!!errors.description}
                            />
                            {errors.description && <div className="text-danger small">{errors.description}</div>}
                        </Col>

                        <Col sm="12">
                            <div className="form-check">
                                <Input
                                    type="checkbox"
                                    id="is_active"
                                    name="is_active"
                                    checked={formData.is_active}
                                    onChange={handleCheckboxChange}
                                />
                                <Label className="form-check-label" for="is_active">
                                    {t('Active')}
                                </Label>
                            </div>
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
                        <span className={isLoading ? 'invisible' : ''}>{t('Update')}</span>
                    </Button>
                    <Button color="secondary" onClick={toggle}>{t('Cancel')}</Button>
                </ModalFooter>
            </Form>
        </Modal>
    )
}

export default EditServiceModal
