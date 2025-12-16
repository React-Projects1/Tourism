import React, { useState, useEffect, useRef, Fragment } from 'react';
import { Button, Input, Label, Spinner, Form, Row, Col } from 'reactstrap';
import BaseSidebar from '@components/sidebar';
import { useTranslation } from 'react-i18next';
import SuccessAlert from '../components/handleStatusCode/success';
import ErrorAlert from '../components/handleStatusCode/error';
import CreatableSelect from 'react-select/creatable';
import Flatpickr from 'react-flatpickr';
// ** Styles 
import '@styles/react/libs/flatpickr/flatpickr.scss'

import { useStoreTourMutation, useUpdateTourMutation } from '../../redux/rtkQuery/tours';

const Sidebar = ({ open, toggleSidebar, mode = 'create', productData, productLoading, productFetching }) => {
    const { t, i18n } = useTranslation(['global', 'tours']);

    // ** Form State
    const [form, setForm] = useState({
        name: '', description: '', price: '', price_type: '',
        is_active: true, from: '', to: ''
    });
    const [existingMedia, setExistingMedia] = useState([]);
    const [deletedMedia, setDeletedMedia] = useState([]);
    const [existingMainImage, setExistingMainImage] = useState(null);

    const mainImageRef = useRef(null);
    const mediaFilesRef = useRef(null);

    // ** API Hooks
    const [storeTour, { isLoading: isAdding, data: addData, status: addStatus, error: addError }] = useStoreTourMutation();
    const [updateTour, { isLoading: isUpdating, data: updateData, status: updateStatus, error: updateError }] = useUpdateTourMutation();

    // ** Load form in edit mode
    useEffect(() => {
        if (mode === 'edit' && productData?.data) {
            const tData = productData.data;
            setForm({
                name: tData.name,
                description: tData.description || '',
                price: tData.price,
                price_type: tData.price_type,
                is_active: tData.is_active,
                from: tData.from?.split(' ')[0] || '',
                to: tData.to?.split(' ')[0] || '',
            });
            setExistingMedia(tData.media || []);
            setExistingMainImage(tData.image || null);
        } else if (mode === 'create') resetForm();
    }, [mode, productData]);

    // ** Handle input changes
    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    };

    // ** Build FormData
    const buildFormData = () => {
        const fd = new FormData();
        fd.append('name', form.name);
        fd.append('description', form.description);
        fd.append('price', form.price);
        fd.append('price_type', form.price_type);
        fd.append('is_active', form.is_active ? '1' : '0');
        fd.append('from', form.from);
        fd.append('to', form.to);

        if (mainImageRef.current?.files[0]) fd.append('image', mainImageRef.current.files[0]);
        if (mediaFilesRef.current?.files.length) Array.from(mediaFilesRef.current.files).forEach(file => fd.append('media[]', file));
        deletedMedia.forEach(id => fd.append('deleted_media[]', id));
        if (mode === 'edit') fd.append('_method', 'PUT');
        return fd;
    };

    // ** Submit form
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const fd = buildFormData();
            if (mode === 'edit') await updateTour({ id: productData.data.id, formData: fd }).unwrap();
            else await storeTour(fd).unwrap();
        } catch (err) {
            console.error("Error submitting form:", err);
            ErrorAlert({ title: t('Error'), body: err?.data?.message || t('Unexpected error'), button: t('Done') });
        }
    };

    // ** Handle alerts
    const prevAddStatus = useRef('');
    const prevUpdateStatus = useRef('');

    useEffect(() => {
        if (addStatus === 'fulfilled' && prevAddStatus.current !== 'fulfilled') {
            SuccessAlert({
                title: t('Success'),
                body: addData?.message || t('Tour added successfully!', { ns: 'tours' }),
                position: 'top-left'
            });

            if (mode === 'create') resetForm();
            toggleSidebar();

        } else if (addStatus === 'rejected' && prevAddStatus.current !== 'rejected') {
            ErrorAlert({
                title: t('Failed'),
                body: addError?.data?.message || t('Something went wrong.')
            });
        }
        prevAddStatus.current = addStatus;
    }, [addStatus, addData, addError]);

    useEffect(() => {
        if (updateStatus === 'fulfilled' && prevUpdateStatus.current !== 'fulfilled') {
            SuccessAlert({
                title: t('Success'),
                body: updateData?.message || t('Tour updated successfully!'),
                position: 'top-left'
            });
            toggleSidebar();

        } else if (updateStatus === 'rejected' && prevUpdateStatus.current !== 'rejected') {
            ErrorAlert({
                title: t('Failed'),
                body: updateError?.data?.message || t('Something went wrong.')
            });
        }
        prevUpdateStatus.current = updateStatus;
    }, [updateStatus, updateData, updateError]);

    const resetForm = () => {
        setForm({ name: '', description: '', price: '', price_type: '', is_active: true, from: '', to: '' });
        setDeletedMedia([]); setExistingMedia([]); setExistingMainImage(null);
        if (mainImageRef.current) mainImageRef.current.value = '';
        if (mediaFilesRef.current) mediaFilesRef.current.value = '';
    };

    const handleMediaDelete = mediaId => {
        setExistingMedia(prev => prev.filter(m => m.id !== mediaId));
        setDeletedMedia(prev => [...prev, mediaId]);
    };

    const title = mode === 'create' ? t('Add Tour', { ns: 'tours' }) : t('Edit Tour', { ns: 'tours' });

    return (
        <BaseSidebar size="lg" open={open} title={title} headerClassName='mb-1' contentClassName='pt-0' toggleSidebar={toggleSidebar}>
            {mode === 'edit' && (productLoading || productFetching) ? (
                <div className='d-flex align-items-center justify-content-center' style={{ minHeight: '500px' }}>
                    <Spinner color='primary' size='lg' type='grow' />
                </div>
            ) : (
                <Form onSubmit={handleSubmit}>
                    <Fragment>
                        <div className='mb-1'>
                            <Label for="name">{t('Name')} <span className='text-danger'>*</span></Label>
                            <Input id="name" name="name" value={form.name} onChange={handleChange} />
                        </div>
                        <div className='mb-1'>
                            <Label for="description">{t('Description')} <span className='text-danger'>*</span></Label>
                            <Input type="textarea" id="description" name="description" value={form.description} onChange={handleChange} />
                        </div>
                        <Row >
                            <Col md="6" className='mb-1'>
                                <Label for="price">{t('Price')} <span className='text-danger'>*</span></Label>
                                <Input type="number" id="price" name="price" value={form.price} onChange={handleChange} />
                            </Col>
                            <Col md="6" className='mb-1'>
                                <Label for="price_type">{t('Price type')} <span className='text-danger'>*</span></Label>
                                <CreatableSelect
                                    options={[
                                        { value: 'DLR', label: 'DLR' },
                                        { value: 'SYP', label: 'SYP' }
                                    ]}
                                    className='react-select text-start'
                                    classNamePrefix='select'
                                    value={form.price_type ? { value: form.price_type, label: form.price_type } : null}
                                    onChange={selected => setForm(prev => ({ ...prev, price_type: selected?.value || '' }))}
                                />
                            </Col>
                        </Row>

                        <Row>
                            <Col md="6" className='mb-1'>
                                <Label for="from">{t('From')} <span className='text-danger'>*</span></Label>
                                <Flatpickr
                                    className='form-control'
                                    placeholder={t('Select start date', { ns: 'tours' })}
                                    options={{ dateFormat: 'Y-m-d' }}
                                    value={form.from}
                                    onChange={(dates, dateStr) => setForm(prev => ({ ...prev, from: dateStr }))}
                                />
                            </Col>
                            <Col md="6" className='mb-1'>
                                <Label for="to">{t('To')} <span className='text-danger'>*</span></Label>
                                <Flatpickr
                                    className='form-control'
                                    placeholder={t('Select end date', { ns: 'tours' })}
                                    options={{ dateFormat: 'Y-m-d' }}
                                    value={form.to}
                                    onChange={(dates, dateStr) => setForm(prev => ({ ...prev, to: dateStr }))}
                                />
                            </Col>
                        </Row>

                        {mode === 'edit' && existingMainImage &&
                            <div className='mb-2'>
                                <Label>{t('Current Main Image')}</Label>
                                <img src={existingMainImage} alt="main-media" style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: '5px' }} />
                            </div>
                        }
                        <div className='mb-1'>
                            <Label>{t('Main Image')} {mode === 'create' && <span className='text-danger'>*</span>}</Label>
                            <Input type="file" innerRef={mainImageRef} />
                        </div>
                        <div className='mb-1'>
                            <Label>{t('Additional Media')}</Label>
                            <Input type="file" multiple innerRef={mediaFilesRef} />
                        </div>
                        {mode === 'edit' && existingMedia.length > 0 &&
                            <div className='mb-2'>
                                <Label>{t('Current Media')}</Label>
                                <div className='d-flex flex-wrap gap-2 mt-2'>
                                    {existingMedia.map(m => (
                                        <div key={m.id} className="position-relative">
                                            <img src={m.url} alt="media" style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: '5px' }} />
                                            <Button color="danger" size="sm" className={`btn-icon position-absolute top-0 ${i18n.language === 'ar' ? 'start-0' : 'end-0'} rounded-circle`}
                                                onClick={() => handleMediaDelete(m.id)} style={{ transform: 'translate(50%,-50%)' }}>&times;</Button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        }

                        <div className='mb-1'>
                            <Label className="form-label">{t('Tour Status', { ns: 'tours' })}</Label>
                            <div className='d-flex gap-2 align-items-center'>
                                <div><Input type="checkbox" name="is_active" checked={form.is_active} onChange={handleChange} /> {t('Active')}</div>
                            </div>
                        </div>

                        <div className="d-flex mt-2">
                            <Button type='submit' color='primary' className='position-relative' disabled={isAdding || isUpdating}>
                                {(isAdding || isUpdating) && <Spinner color='white' size='sm' type='grow' className='position-absolute top-50 start-50 translate-middle' />}
                                <span className={(isAdding || isUpdating) ? 'invisible' : ''}>{t('Submit')}</span>
                            </Button>
                            <Button type="button" color="secondary" outline className="ms-2" onClick={resetForm}>{t('Cancel')}</Button>
                        </div>
                    </Fragment>
                </Form>
            )}
        </BaseSidebar>
    );
};

export default Sidebar;
