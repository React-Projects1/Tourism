import React, { useState } from 'react';
import { Input, Button, Row, Col, Spinner, FormFeedback } from 'reactstrap';
import CreatableSelect from 'react-select/creatable';
import Flatpickr from 'react-flatpickr';
import Validation from '../../../services/validationService';
import '@styles/react/libs/flatpickr/flatpickr.scss';
import { useTranslation } from 'react-i18next';

const StepProfile = ({ profileData, setProfileData, handleCompleteProfile, profileLoading }) => {

    const [errors, setErrors] = useState({});
    const { t, i18n } = useTranslation();

    const handleSubmit = () => {
        const nameError = Validation.validateName({ name: profileData.name });
        const emailError = Validation.validateEmail({ email: profileData.email });
        const birthError = !profileData.birth_date ? { birth_date: t("Please select your birth date!") } : false;
        const genderError = profileData.is_male === null ? { is_male: t("Please select your gender!") } : false;
        const avatarError = Validation.validateImage(profileData.avatar);

        const validationErrors = {
            ...(nameError || {}),
            ...(emailError || {}),
            ...(birthError || {}),
            ...(genderError || {}),
            ...(avatarError || {})
        };

        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        setErrors({});
        handleCompleteProfile();
    };

    const clearError = (fieldName) => {
        if (errors[fieldName]) {
            setErrors(prev => ({ ...prev, [fieldName]: null }));
        }
    };

    const errorClass = i18n.language === 'ar' ? 'text-start' : 'text-end';

    return (
        <div className='d-flex flex-column gap-1'>
            <div>
                <Input
                    type='text'
                    placeholder={t('Name')}
                    value={profileData.name}
                    onChange={(e) => {
                        setProfileData({ ...profileData, name: e.target.value });
                        clearError('name');
                    }}
                    invalid={!!errors.name}
                />
                {errors.name && (
                    <FormFeedback>{errors.name}</FormFeedback>
                )}
            </div>

            <div>
                <Input
                    type='email'
                    placeholder={t('Email')}
                    value={profileData.email}
                    onChange={(e) => {
                        setProfileData({ ...profileData, email: e.target.value });
                        clearError('email');
                    }}
                    invalid={!!errors.email}
                />
                {errors.email && (
                    <FormFeedback>{errors.email}</FormFeedback>
                )}
            </div>

            <Row>
                <Col xs={6}>
                    <Flatpickr
                        className={`form-control  ${errors.birth_date ? 'is-invalid' : ''}`}
                        placeholder={t('Birth Date')}
                        options={{ dateFormat: 'Y-m-d' }}
                        value={profileData.birth_date}
                        onChange={(selectedDates, dateStr) => {
                            setProfileData({ ...profileData, birth_date: dateStr });
                            clearError('birth_date');
                        }}
                    />
                    {errors.birth_date && (
                        <div className={`invalid-feedback d-block ${errorClass}`}>
                            {errors.birth_date}
                        </div>
                    )}
                </Col>

                <Col xs={6}>
                    <CreatableSelect
                        options={[
                            { value: '1', label: t('Male') },
                            { value: '0', label: t('Female') }
                        ]}
                        value={
                            profileData.is_male !== null
                                ? { value: profileData.is_male, label: profileData.is_male ? t('Male') : t('Female') }
                                : null
                        }
                        placeholder={t('Select gender')} 
                        className='react-select text-start'
                        classNamePrefix='select'
                        onChange={(selectedOption) => {
                            setProfileData({ ...profileData, is_male: selectedOption.value });
                            clearError('is_male');
                        }}
                    />

                    {errors.is_male && (
                        <div className={`invalid-feedback d-block ${errorClass}`}>
                            {errors.is_male}
                        </div>
                    )}
                </Col>
            </Row>

            <div>
                <Input
                    type='file'
                    onChange={(e) => {
                        setProfileData({ ...profileData, avatar: e.target.files[0] });
                        clearError('image');
                    }}
                    invalid={!!errors.image}
                    className=''
                />
                {errors.image && (
                    <FormFeedback>{errors.image}</FormFeedback>
                )}
            </div>

            <Button
                color='primary'
                block
                onClick={handleSubmit}
                disabled={profileLoading}
            >
                {profileLoading ? (
                    <Spinner color='white' size='sm' type='grow' />
                ) : (
                    t('Submit')
                )}
            </Button>
        </div>
    );
};

export default StepProfile;
