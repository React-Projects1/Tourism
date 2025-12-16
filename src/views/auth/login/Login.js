// ** React Imports
import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { browserName, osName, osVersion } from 'react-device-detect'
import i18n from '../../../configs/i18n'

// ** Reactstrap Imports
import { Card, CardBody, CardTitle, CardText } from 'reactstrap'

// ** Custom Components
import SuccessAlert from '../../components/handleStatusCode/success'
import ErrorAlert from '../../components/handleStatusCode/error'

// ** Hooks
import { getHomeRouteForLoggedInUser } from '../../../utility/Utils'

// ** Styles
import '@styles/react/pages/page-authentication.scss'

// ** Images
import logo from '../../../assets/images/base/dark-logo.png'

// ** RTK Methods
import { useLoginMutation, useVerifyOtpMutation, useResendOtpMutation, useCompleteProfileMutation } from '../../../redux/rtkQuery/auth'

// ** Validations
import Validation from '../../../services/validationService'

import StepPhone from './StepPhone';
import StepOtp from './StepOtp';
import StepProfile from './StepProfile';
import { useDispatch } from 'react-redux'
import { adminSlice } from '../../../redux/rtkQuery/admin'

const Login = () => {
  const navigate = useNavigate()
  const { t } = useTranslation()
  const dispatch = useDispatch();

  const [step, setStep] = useState(1)
  const [phone, setPhone] = useState('')
  const [tempToken, setTempToken] = useState(null)
  const [errors, setErrors] = useState({})
  const [authData, setAuthData] = useState(null)
  const [otpInputs, setOtpInputs] = useState(new Array(6).fill(''))
  const [profileData, setProfileData] = useState({
    name: '',
    avatar: null,
    is_male: null,
    birth_date: '',
    email: ''
  })

  // ** import methods
  const [login, { data: loginData, isLoading: loginLoading, status: loginStatus, error: loginError }] = useLoginMutation()
  const [verifyOtp, { data: otpData, isLoading: otpLoading, status: otpStatus, error: otpError }] = useVerifyOtpMutation()
  const [resendOtp, { isLoading: resendLoading }] = useResendOtpMutation();
  const [completeProfile, { data: completeData, isLoading: profileLoading }] = useCompleteProfileMutation()


  // ** handle login with phone number
  const handleLogin = () => {
    const validationErrors = Validation.validatePhone({ phone_number: phone })
    if (validationErrors) {
      setErrors(validationErrors)
    } else {
      login({
        body: {
          full_name: null,
          phone_number: phone
        }
      })
    }
  }

  // ** handle verify otp
  const handleVerifyOtp = () => {
    const otpValue = otpInputs.join('')
    const validationErrors = Validation.validateOtp({ otp: otpValue })

    if (validationErrors) {
      setErrors(validationErrors)
    } else {
      verifyOtp({
        body: {
          otp: otpValue,
          notification_token: "some_token",
          device_name: `${browserName}, ${osName} ${osVersion}`,
          full_name: null
        },
        token: tempToken
      })
    }
  }

  // ** handle resend otp
  const handleResendOtp = async (e) => {
    e.preventDefault();
    try {
      const result = await resendOtp({ token: tempToken }).unwrap();
      SuccessAlert({
        title: t("OTP Sent"),
        body: t("Please check your phone for the new OTP"),
        position: 'top-left'
      });
    } catch (error) {
      ErrorAlert({
        title: t("Error"),
        body: error?.data?.message || t("Something went wrong"),
        button: t("Done")
      });
    }
  };

  // ** Handle Complete Profile
  const handleCompleteProfile = async () => {
    try {
      const formData = new FormData()
      Object.keys(profileData).forEach(key => {
        if (profileData[key] !== null) formData.append(key, profileData[key])
      })
      const isMaleValue = profileData.is_male ? 1 : 0;
      formData.append('is_male', isMaleValue);

      const result = await completeProfile({ body: formData, token: tempToken }).unwrap()

      if (result.status_code === 200) {
        localStorage.setItem("token", otpData.data.tokens.access_token)
        localStorage.setItem("refresh", otpData.data.tokens.refresh_token)
        const user = otpData?.data?.user;

        const userData = {
          role_id: user.role_id,
          role_name: user.role_name,
          is_service_provider: user.is_service_provider,
          service_provider_type: user.service_provider_type,
          service_provider_id: user.service_provider_id,
        };

        localStorage.setItem("userData", JSON.stringify(userData));
        i18n.changeLanguage('en')
        localStorage.setItem('i18nextLng', 'en')

        SuccessAlert({
          title: t("Success"),
          body: completeData?.message || t("Profile completed successfully"),
          position: 'top-left'
        })
        navigate(getHomeRouteForLoggedInUser())
      }
    } catch (error) {
      ErrorAlert({
        title: t("Error"),
        body: error?.data?.message || t("Something went wrong"),
        button: t("Done")
      })
    }
  }

  // ** handle Inputs verify otp
  const handleOtpChange = (e, index) => {
    const value = e.target.value.replace(/[^0-9]/g, '')
    const newOtpInputs = [...otpInputs]
    newOtpInputs[index] = value
    setOtpInputs(newOtpInputs)

    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`)
      nextInput?.focus()
    }
  }

  // ** handle login response
  useEffect(() => {
    if (loginStatus === 'fulfilled' && loginData) {
      setTempToken(loginData.data.tokens.access_token)
      setStep(2)
      SuccessAlert({
        title: t("OTP Sent"),
        body: loginData?.message || t("Please check your phone for the OTP"),
        position: 'top-left'
      })
      console.log(loginData.data.otp);
      
    }

    if (loginStatus === 'rejected') {
      ErrorAlert({
        title: t("Login Failed"),
        body: loginError?.data?.message || t("Invalid phone number"),
        button: t("Done")
      })
    }
  }, [loginStatus])

  // ** handle verify otp response
  useEffect(() => {
    if (otpStatus === 'fulfilled' && otpData) {
      if (otpData?.status_code === 200) {
        localStorage.setItem("token", otpData.data.tokens.access_token)
        localStorage.setItem("refresh", otpData.data.tokens.refresh_token)
        const user = otpData?.data?.user;

        const userData = {
          role_id: user.role_id,
          role_name: user.role_name,
          is_service_provider: user.is_service_provider,
          service_provider_type: user.service_provider_type,
          service_provider_id: user.service_provider_id,
        };

        localStorage.setItem("userData", JSON.stringify(userData));
        i18n.changeLanguage('en')
        localStorage.setItem('i18nextLng', 'en')

        SuccessAlert({
          title: otpData.data.user?.name,
          body: otpData?.message || t("Welcome back! We wish you a productive day"),
          position: 'top-left'
        })
        navigate(getHomeRouteForLoggedInUser())

      } else if (otpData?.status_code === 220) {
        setTempToken(otpData.data.tokens.access_token)
        setStep(3)
      }
    }

    if (otpStatus === 'rejected') {
      if (otpError?.status === 422 || otpError?.status === 400) {
        ErrorAlert({
          title: t("Login Failed"),
          body: otpError?.data?.message,
          button: t("Done")
        })
      }
      if (otpError?.status === 500) {
        ErrorAlert({
          title: t("Login Failed"),
          body: t("Incorrect password"),
          button: t("Done")
        })
      }
    }
  }, [otpStatus])

  // ** prepare user data 
  useMemo(() => {
    if (otpData && otpData !== undefined) {
      setAuthData({
        user: otpData?.data?.user?.name,
        phone: otpData?.data?.user?.phone_number,
        role: 'user',
        ability: [
          {
            action: 'manage',
            subject: 'all'
          }
        ]
      })
    }
  }, [otpData])

  // ** submit login by enter key method
  const handleKeyPress = (event) => {
    if (event.key === 'Enter') {
      handleLogin()
    }
  }

  return (
    <div className='auth-wrapper auth-basic'>
      <div className='auth-inner my-2'>
        <Card className='mb-0'>
          <CardBody>
            <div className='d-flex justify-content-center'>
              <img src={logo} width={200} height={150} alt="logo" />
            </div>
            <CardTitle tag='h4' className='mb-1 mt-2 text-center'>
              {t("Welcome to Tourism Dashboard")}
            </CardTitle>
            <CardText className='mb-2 text-center'>
              {{
                1: t('Login with your phone number to receive OTP'),
                2: t('We sent a verification code to your phone. Please enter it below.'),
                3: t('Complete your profile information to continue.'),
              }[step] || t('Unknown step')}
            </CardText>

            {step === 1 && <StepPhone
              phone={phone}
              setPhone={setPhone}
              errors={errors}
              setErrors={setErrors}
              handleLogin={handleLogin}
              loginLoading={loginLoading}
              handleKeyPress={handleKeyPress}
            />}

            {step === 2 && <StepOtp
              otpInputs={otpInputs}
              handleOtpChange={handleOtpChange}
              handleVerifyOtp={handleVerifyOtp}
              otpLoading={otpLoading}
              errors={errors}
              setErrors={setErrors}
              handleResendOtp={handleResendOtp}
            />}

            {step === 3 && <StepProfile
              profileData={profileData}
              setProfileData={setProfileData}
              handleCompleteProfile={handleCompleteProfile}
              profileLoading={profileLoading}
            />}
          </CardBody>
        </Card>
      </div>
    </div>
  )
}


export default Login
