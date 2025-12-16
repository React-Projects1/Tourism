// ** React Imports
import { Fragment, useEffect, useState } from 'react'

// ** Reactstrap Imports
import { Row, Col, Card, Button, CardBody, CardTitle, CardHeader, Spinner, Label, Input, FormFeedback } from 'reactstrap'

// ** Custom Components
import { useUpdateNumberMutation, useVerifyOtpMutation } from '../../../redux/rtkQuery/admin'
import SuccessAlert from '../../components/handleStatusCode/success'
import ErrorAlert from '../../components/handleStatusCode/error'

// ** Validations
import Validation from '../../../services/validationService'
import { useTranslation } from 'react-i18next'
import DeleteAccount from './DeleteAccount'

const PrivacyTab = ({ id, data }) => {
  const { t, i18n } = useTranslation(['global', 'profile'])

  // ** Phone Number
  const [updatePhone, { data: phoneData, isLoading: phoneLoading, status: phoneStatus, error: phoneError }] = useUpdateNumberMutation()
  const [phone, setPhone] = useState({ phone_number: data?.phone_number })
  const [errors, setErrors] = useState({})
  const [otpStep, setOtpStep] = useState(false)
  const [otp, setOtp] = useState(new Array(6).fill(''))

  // ** OTP Verification
  const [verifyOtp, { data: otpData, isLoading: otpLoading, status: otpStatus, error: otpError }] = useVerifyOtpMutation()

  // ** Handle phone submit
  const handleSubmitPhone = () => {
    const validationErrors = Validation.validatePhone({ phone_number: phone.phone_number })
    if (validationErrors) {
      setErrors(validationErrors)
      return
    }
    const body = new FormData()
    body.append('phone_number', phone.phone_number)
    updatePhone({ body })
  }

  // ** Handle OTP submit
  const handleSubmitOtp = () => {
    const otpValue = otp.join('')
    if (otpValue.length !== 6) {
      setErrors({ otp: t('Please enter a valid OTP', { ns: 'profile' }) })
      return
    }
    const body = new FormData()
    body.append('otp', otpValue)
    verifyOtp({ body })
  }

  // ** Handle input change for OTP
  const handleOtpChange = (e, index) => {
    const val = e.target.value.replace(/\D/g, '')
    const newOtp = [...otp]
    newOtp[index] = val
    setOtp(newOtp)
    if (val && index < 5) {
      document.getElementById(`otp-${index + 1}`).focus()
    }
  }

  // ** Effect for phone response
  useEffect(() => {
    if (phoneStatus === 'fulfilled' || phoneData) {
      SuccessAlert({
        title: t("OTP Sent"),
        body: phoneData?.message || t("Please check your phone for the OTP", { ns: 'profile' }),
        position: 'top-left'
      })

      setOtpStep(true)
    } else if (phoneStatus === 'rejected') {
      ErrorAlert({
        title: t("Login Failed"),
        body: phoneError?.data?.message || t("Invalid phone number", { ns: 'profile' }),
        button: t("Done")
      })
    }
  }, [phoneStatus])

  // ** Effect for OTP response
  useEffect(() => {
    if (otpStatus === 'fulfilled' || otpData) {
      SuccessAlert({
        title: t("Success"),
        body: otpData?.message || t("Phone number updated successfully", { ns: 'profile' }),
        position: 'top-left'
      })
      setOtpStep(false)
    } else if (otpStatus === 'rejected') {
      ErrorAlert({
        title: t("Failed"),
        body: otpError?.data?.message || t("Invalid OTP", { ns: 'profile' }),
        button: t("Done")
      })
    }
  }, [otpStatus])

  return (
    <Fragment>
      <Card>
        <CardHeader className='border-bottom'>
          <CardTitle tag='h4'>{t('Update Phone Number', { ns: 'profile' })}</CardTitle>
        </CardHeader>
        <CardBody className='pt-1'>
          {!otpStep ? (
            <Row>
              <Col sm='6'>
                <Label for='login-phone'>{t('Phone Number', { ns: 'profile' })}</Label>
                <Input
                  type='tel'
                  value={phone.phone_number}
                  onChange={e => setPhone({ ...phone, phone_number: e.target.value.replace(/(?!^\+)\D/g, '').slice(0, 13) })}
                  invalid={!!errors['phone_number']}
                  placeholder={t('+963XXXXXXXXX')}
                />
                {errors['phone_number'] && <FormFeedback>{errors['phone_number']}</FormFeedback>}
                <Button
                  type='submit'
                  className='mt-1 px-2 position-relative'
                  color='primary'
                  onClick={handleSubmitPhone}
                  disabled={phoneLoading}>
                  {phoneLoading && (
                    <Spinner
                      color='white'
                      size='sm'
                      type='grow'
                      className='position-absolute top-50 start-50 translate-middle'
                    />
                  )}
                  <span className={phoneLoading ? 'invisible' : ''}>
                    {t('Submit')}
                  </span>
                </Button>

                <div className='mt-3'>
                  <p className='fw-bolder'>{t('Phone Number Requirements', { ns: 'profile' })}</p>
                  <ul className='ps-1 ms-25'>
                    <li>{t("Must start with the country code", { ns: 'profile' })}{' '}
                      <span dir='ltr'> +963</span></li>
                    <li>{t("Must contain 10 digits after the country code", { ns: 'profile' })}</li>
                    <li>{t("Cannot contain letters or special characters", { ns: 'profile' })}</li>
                  </ul>
                </div>
              </Col>
            </Row>
          ) : (
            <Row>
              <Col xs="12" >
                <Label>{t('Enter OTP', { ns: 'profile' })}</Label>
                <div className='d-flex flex-wrap gap-2'>
                  {otp.map((value, index) => (
                    <Input
                      key={index}
                      id={`otp-${index}`}
                      type='tel'
                      autoFocus={index === 0}
                      maxLength='1'
                      className='auth-input text-center mb-1'
                      value={value}
                      onChange={e => handleOtpChange(e, index)}
                      invalid={!!errors['otp']}
                      style={{
                        width: '50px',   
                        height: '50px',     
                        fontSize: '1.5rem',
                        padding: '0',        
                      }}
                    />
                  ))}
                </div>

                {errors['otp'] && <FormFeedback>{errors['otp']}</FormFeedback>}
                <div className='d-flex mt-1'>
                  <Button
                    type='submit'
                    className='mt-1 px-2 position-relative'
                    color='primary'
                    onClick={handleSubmitOtp}
                    disabled={otpLoading}>
                    {otpLoading && (
                      <Spinner
                        color='white'
                        size='sm'
                        type='grow'
                        className='position-absolute top-50 start-50 translate-middle'
                      />
                    )}
                    <span className={otpLoading ? 'invisible' : ''}>
                      {t('Send OTP', { ns: 'profile' })}
                    </span>
                  </Button>
                </div>
              </Col>
            </Row>
          )}
        </CardBody>
      </Card>

      <DeleteAccount />
    </Fragment>
  )
}

export default PrivacyTab
