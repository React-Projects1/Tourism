import React from 'react';
import { useTranslation } from 'react-i18next';
import { Input, Label, Button, FormFeedback, Spinner } from 'reactstrap';

const StepPhone = ({ phone, setPhone, errors, handleLogin, loginLoading, handleKeyPress, setErrors }) => {
    const { t, i18n } = useTranslation()

    const handlePhoneChange = (e) => {
        const cleanedValue = e.target.value.replace(/(?!^\+)\D/g, '').slice(0, 13);
        setPhone(cleanedValue);

        if (errors['phone_number']) {
            setErrors((prev) => ({ ...prev, phone_number: null }));
        }
    };

    return (
        <div className='mb-1'>
            <Label className='form-label ' for='login-phone'>
                {t('Phone Number')}
            </Label>
            <Input
                type='tel'
                name='phone'
                value={phone}
                onChange={handlePhoneChange}
                invalid={!!errors['phone_number'] && phone.trim() === ''}
                placeholder={t('+963XXXXXXXXX')}
                onKeyPress={handleKeyPress}
            />
            {errors['phone_number'] && (
                <FormFeedback >
                    {errors['phone_number']}
                </FormFeedback>
            )}
            <Button color='primary' block className='mt-2 ' onClick={handleLogin}
                disabled={loginLoading}>
                {loginLoading ? <Spinner color='white' size='sm' type='grow' /> : t('Submit')}
            </Button>
        </div>
    );
};

export default StepPhone;
