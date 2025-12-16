import React, { useState, useEffect, useRef, Fragment } from 'react';
import { Button, Input, Label, Spinner, Form, Row, Col } from 'reactstrap';
import BaseSidebar from '@components/sidebar';
import { useTranslation } from 'react-i18next';
import Select from 'react-select';
import CreatableSelect from 'react-select/creatable';
import makeAnimated from 'react-select/animated';
import { selectThemeColors } from '@utils';
import SuccessAlert from '../components/handleStatusCode/success';
import ErrorAlert from '../components/handleStatusCode/error';
import {
    useGetFiltersQuery,
    useStoreAccommodationUnitMutation,
    useUpdateAccommodationUnitMutation
} from '../../redux/rtkQuery/AccommodationUnits';

const animatedComponents = makeAnimated();

const Sidebar = ({ open, toggleSidebar, mode = 'create', unitData, unitLoading, unitFetching }) => {
    const { t, i18n } = useTranslation(['global', 'accommodationUnits']);

    // ** Form State
    const [form, setForm] = useState({
        name: '', description: '', type: '', people_capacity: '', price: '',
        price_type: '', price_unit: '', is_active: true, is_reserved: false
    });
    const [selectedFeatures, setSelectedFeatures] = useState([]);
    const [selectedDays, setSelectedDays] = useState([]);
    const [existingMedia, setExistingMedia] = useState([]);
    const [deletedMedia, setDeletedMedia] = useState([]);
    const [existingMainImage, setExistingMainImage] = useState(null);

    const mainImageRef = useRef(null);
    const mediaFilesRef = useRef(null);

    // ** API Hooks
    const { data: filters, isLoading: filtersLoading, isError: filtersError } = useGetFiltersQuery();
    const [storeUnit, { isLoading: isAdding, data: addData, status: addStatus, error: addError }] = useStoreAccommodationUnitMutation();
    const [updateUnit, { isLoading: isUpdating, data: updateData, status: updateStatus, error: updateError }] = useUpdateAccommodationUnitMutation();

    const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
        .map(d => ({ value: d, label: t(d) }));

    // ** Load form in edit mode
    useEffect(() => {
        if (mode === 'edit' && unitData?.data) {
            const u = unitData.data;
            setForm({
                name: u.name, description: u.description || '', type: u.type,
                people_capacity: u.people_capacity, price: u.price,
                price_type: u.price_type, price_unit: u.price_unit,
                is_active: u.is_active, is_reserved: u.is_reserved
            });
            setSelectedFeatures(u.features.map(f => ({ value: f.id, label: f.name })));
            setSelectedDays(u.available_days.map(d => ({ value: d, label: t(d) })));
            setExistingMedia(u.media);
            setExistingMainImage(u.image || null);
        } else if (mode === 'create') resetForm();
    }, [mode, unitData]);

    // ** Handle input changes
    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    };

    // ** Build FormData
    const buildFormData = () => {
        const fd = new FormData();
        Object.entries(form).forEach(([key, value]) => fd.append(key, value));
        fd.append('is_active', form.is_active ? '1' : '0');
        fd.append('is_reserved', form.is_reserved ? '1' : '0');
        if (mainImageRef.current?.files[0]) fd.append('image', mainImageRef.current.files[0]);
        if (mediaFilesRef.current?.files.length) Array.from(mediaFilesRef.current.files).slice(0, 10).forEach(file => fd.append('media[]', file));
        deletedMedia.forEach(id => fd.append('deleted_media[]', id));
        selectedFeatures.forEach((f, i) => fd.append(`features[${i}]`, f.value));
        selectedDays.forEach((d, i) => fd.append(`available_days[${i}]`, d.value));
        if (mode === 'edit') fd.append('_method', 'PUT');
        return fd;
    };

    // ** Submit form
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const fd = buildFormData();
            if (mode === 'edit') await updateUnit({ id: unitData.data.id, body: fd }).unwrap();
            else await storeUnit(fd).unwrap();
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
            SuccessAlert({ title: t('Success'), body: addData?.message || t('Accommodation unit added successfully!', { ns: 'accommodationUnits' }), position: 'top-left' });
            if (mode === 'create') resetForm();
            toggleSidebar();
        } else if (addStatus === 'rejected' && prevAddStatus.current !== 'rejected') {
            ErrorAlert({ title: t('Failed'), body: addError?.data?.message || t('Something went wrong.') });
        }
        prevAddStatus.current = addStatus;
    }, [addStatus, addData, addError]);

    useEffect(() => {
        if (updateStatus === 'fulfilled' && prevUpdateStatus.current !== 'fulfilled') {
            SuccessAlert({ title: t('Success'), body: updateData?.message || t('Accommodation unit updated successfully!', { ns: 'accommodationUnits' }), position: 'top-left' });
            toggleSidebar();
        } else if (updateStatus === 'rejected' && prevUpdateStatus.current !== 'rejected') {
            ErrorAlert({ title: t('Failed'), body: updateError?.data?.message || t('Something went wrong.') });
        }
        prevUpdateStatus.current = updateStatus;
    }, [updateStatus, updateData, updateError]);


    const resetForm = () => {
        setForm({ name: '', description: '', type: '', people_capacity: '', price: '', price_type: '', price_unit: '', is_active: true, is_reserved: false });
        setSelectedFeatures([]); setSelectedDays([]); setDeletedMedia([]); setExistingMedia([]); setExistingMainImage(null);
        if (mainImageRef.current) mainImageRef.current.value = '';
        if (mediaFilesRef.current) mediaFilesRef.current.value = '';
    };

    const handleMediaDelete = mediaId => {
        setExistingMedia(prev => prev.filter(m => m.id !== mediaId));
        setDeletedMedia(prev => [...prev, mediaId]);
    };

    const renderCreatableSelect = (value, options, onChange, placeholder) => (
        <CreatableSelect
            theme={selectThemeColors} className='react-select text-start' classNamePrefix='select'
            options={options} value={options.find(opt => opt.value === value) || null}
            onChange={selected => onChange(selected?.value || '')} placeholder={placeholder}
        />
    );

    const title = mode === 'create' ? t('Add Accommodation Unit', { ns: 'accommodationUnits' }) : t('Edit Accommodation Unit', { ns: 'accommodationUnits' });

    return (
        <BaseSidebar size="lg" open={open} title={title} headerClassName='mb-1' contentClassName='pt-0' toggleSidebar={toggleSidebar}>
            {mode === 'edit' && (unitLoading || unitFetching) ? (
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
                        <Row>
                            <Col md="6">
                                <div className='mb-1'>
                                    <Label for="people_capacity">{t('People Capacity')}<span className='text-danger'>*</span></Label>
                                    <Input type="number" id="people_capacity" name="people_capacity" value={form.people_capacity} onChange={handleChange} />
                                </div>
                            </Col>
                            <Col md="6">
                                <div className='mb-1'>
                                    <Label for="price">{t('Price')}<span className='text-danger'>*</span></Label>
                                    <Input type="number" id="price" name="price" value={form.price} onChange={handleChange} />
                                </div>
                            </Col>
                        </Row>

                        <Row>
                            <Col md="6">
                                <div className='mb-1'>
                                    <Label for="price_unit">{t('Price Unit')}<span className='text-danger'>*</span></Label>
                                    {filtersLoading ? <Spinner size="sm" /> : filtersError ? <p>{t('Error loading')}</p> :
                                        renderCreatableSelect(form.price_unit, filters?.data?.price_units?.map(opt => ({ value: opt.key, label: opt.value })), val => setForm(prev => ({ ...prev, price_unit: val })), t('Select price unit'))
                                    }
                                </div>
                            </Col>
                            <Col md="6">
                                <div className='mb-1'>
                                    <Label for="price_type">{t('Price type')}<span className='text-danger'>*</span></Label>
                                    {renderCreatableSelect(form.price_type, [{ value: 'SYP', label: 'SYP' }, { value: 'DLR', label: 'DLR' }], val => setForm(prev => ({ ...prev, price_type: val })), t('Select price type'))}
                                </div>
                            </Col>
                            <Col md="12">
                                <div className='mb-1'>
                                    <Label for="type">{t('Type')}<span className='text-danger'>*</span></Label>
                                    {filtersLoading ? <Spinner size="sm" /> : filtersError ? <p>{t('Error loading')}</p> :
                                        renderCreatableSelect(form.type, filters?.data?.types?.map(opt => ({ value: opt.key, label: opt.value })), val => setForm(prev => ({ ...prev, type: val })), t('Select type'))
                                    }
                                </div>
                            </Col>
                        </Row>

                        <div className='mb-1'>
                            <Label>{t('Features')} <span className='text-danger'>*</span></Label>
                            <Select
                                isClearable={false} theme={selectThemeColors} closeMenuOnSelect={false} components={animatedComponents} isMulti
                                options={filters?.data?.features?.map(f => ({ value: f.id, label: f.name }))} value={selectedFeatures} onChange={setSelectedFeatures}
                                className='react-select' classNamePrefix='select' placeholder={t('Select features')}
                            />
                        </div>
                        <div className='mb-1'>
                            <Label>{t('Available Days')} <span className='text-danger'>*</span></Label>
                            <Select
                                isClearable={false} theme={selectThemeColors} closeMenuOnSelect={false} components={animatedComponents} isMulti
                                options={daysOfWeek} value={selectedDays} onChange={setSelectedDays}
                                className='react-select' classNamePrefix='select' placeholder={t('Select available days')}
                            />
                        </div>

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
                                <div className='d-flex flex-wrap gap-2 mt-1'>
                                    {existingMedia.map(m => (
                                        <div key={m.id} className="position-relative mt-1">
                                            <img src={m.url} alt="media" style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: '5px' }} />
                                            <Button color="danger" size="sm" className={`btn-icon position-absolute top-0 ${i18n.language === 'ar' ? 'start-0' :'end-0'} rounded-circle`}
                                                onClick={() => handleMediaDelete(m.id)} style={{ transform: 'translate(50%,-50%)' }}>&times;</Button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        }

                        <div className='mb-1'>
                            <Label className="form-label">{t('Unit Status', { ns: 'accommodationUnits' })} <span className='text-danger'>*</span></Label>
                            <div className='d-flex gap-2 align-items-center'>
                                <div><Input type="checkbox" name="is_active" checked={form.is_active} onChange={handleChange} /> {t('Is Active')}</div>
                                <div><Input type="checkbox" name="is_reserved" checked={form.is_reserved} onChange={handleChange} /> {t('Is Reserved')}</div>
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