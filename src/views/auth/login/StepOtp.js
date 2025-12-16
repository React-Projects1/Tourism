import React from 'react';
import { useTranslation } from 'react-i18next';
import { Input, Label, Button, Spinner, FormFeedback } from 'reactstrap';

const StepOtp = ({ otpInputs, handleOtpChange, handleVerifyOtp, otpLoading, errors, handleResendOtp, setErrors }) => {

  const { t, i18n } = useTranslation()

  const handleInputChange = (e, index) => {
    handleOtpChange(e, index);
    if (errors['otp']) {
      setErrors(prev => ({ ...prev, otp: null }));
    }
  };

  return (
    <div className='mb-1'>
      <Label className= 'form-label'>
        {t('Enter your 6-digit security code')}
      </Label>

      <div className='d-flex justify-content-center gap-1 mt-1'>
        {otpInputs.map((value, index) => (
          <Input
            dir='ltr'
            key={index}
            id={`otp-${index}`}
            type='tel'
            autoFocus={index === 0}
            maxLength='1'
            className='auth-input text-center mb-1'
            value={value}
            onChange={e => handleInputChange(e, index)}
            invalid={!!errors['otp'] && value.trim() === ''}
            style={{
              width: '45px',
              height: '45px',
              fontSize: '1.3rem',
              padding: '0',
              textAlign: 'center',
            }}
          />
        ))}
      </div>

      {errors['otp'] && (
        <FormFeedback >
          {errors['otp']}
        </FormFeedback>
      )}

      <p className='text-center mt-1'>
        <span>{t("Didn't get the code?")}</span>{' '}
        <a href='#' onClick={handleResendOtp}>
          {t("Resend")}
        </a>
      </p>

      <Button color='primary' block className='mt-2' onClick={handleVerifyOtp}
        disabled={otpLoading}>
        {otpLoading ? <Spinner color='white' size='sm' type='grow' /> : t('Submit')}
      </Button>
    </div>
  );
};

export default StepOtp;
