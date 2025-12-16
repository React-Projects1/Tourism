// ** React Imports
import { Fragment, useState, useMemo } from 'react'
import { Row, Col, Card, Input, Label, Button, CardBody, CardTitle, CardHeader, Spinner, FormFeedback } from 'reactstrap'
import CreatableSelect from 'react-select/creatable';
import Flatpickr from 'react-flatpickr';
import '@styles/react/libs/flatpickr/flatpickr.scss'
import defaultAvatar from '@src/assets/images/base/avatar-blank.png'
import { useUpdateMutation } from '../../../redux/rtkQuery/admin'
import useHeaders from '../../../utility/hooks/useHeaders'
import SuccessAlert from '../../components/handleStatusCode/success'
import ErrorAlert from '../../components/handleStatusCode/error'
import { useTranslation } from 'react-i18next';
import Validation from '../../../services/validationService';

const AccountTab = ({ data }) => {
  const headers = useHeaders()
  const { t, i18n } = useTranslation(['global', 'profile'])
  const [errors, setErrors] = useState({})
  const [update, { data: response, status, error, isLoading: updateLoading }] = useUpdateMutation()


  const [avatar, setAvatar] = useState(data?.avatar)
  const [formData, setFormData] = useState({
    name: data?.name || '',
    email: data?.email || '',
    phone_number: data?.phone_number || '',
    birth_date: data?.birth_date || '',
    is_male: data?.is_male ?? true,
    formAvatar: null,
  })

  const options = [
    { value: '1', label: t('Male', { ns: 'profile' }) },
    { value: '0', label: t('Female', { ns: 'profile' }) }
  ];

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  const onChange = e => {
    const files = e.target.files
    if (files && files[0]) {
      setFormData({ ...formData, formAvatar: files[0] })
      const reader = new FileReader()
      reader.onload = function () {
        setAvatar(reader.result)
      }
      reader.readAsDataURL(files[0])
    }
  }

  const handleSubmit = async () => {
    const body = new FormData()

    const validationErrorsEmail = Validation.validateEmail({ email: formData.email })
    const validationErrorsName = Validation.validateName({ name: formData.name })

    if (validationErrorsEmail || validationErrorsName) {
      setErrors({
        email: validationErrorsEmail?.email || '',
        name: validationErrorsName?.name || ''
      })
      return
    }

    body.append('_method', 'PUT')
    body.append('name', formData.name)
    body.append('email', formData.email)
    body.append('birth_date', formData.birth_date)
    body.append('is_male', formData.is_male ? 1 : 0)
    body.append('delete_image', 0)

    if (formData.formAvatar) {
      body.append('avatar', formData.formAvatar)
    }

    update({ headers, body })
  }

  useMemo(() => {
    if (status === 'fulfilled' && response) {
      SuccessAlert({
        title: t("Success"),
        body: response?.message || t("Updated"),
        position: 'top-left'
      })
      setErrors({})

    } else if (status === 'rejected' && error) {
      ErrorAlert({
        title: t("Error"),
        body: error.data?.message || t("Something went wrong"),
        button: t("Done")
      })
    }
  }, [status, response, error])

  return (
    <Fragment>
      <Card>
        <CardHeader className='border-bottom'>
          <CardTitle tag='h4'>{t("Profile Details", { ns: 'profile' })}</CardTitle>
        </CardHeader>
        <CardBody className='py-2 my-25'>
          <div className='d-flex'>
            <div className='me-25'>
              <img className='rounded me-50' src={avatar || defaultAvatar} alt='Generic placeholder image' height='100' width='100' />
            </div>
            <div className='d-flex align-items-end mt-75 ms-1'>
              <div>
                <Button tag={Label} className='mb-75 me-75' size='sm' color='primary'>
                  {t("Upload", { ns: 'profile' })}
                  <Input type='file' onChange={onChange} hidden accept='image/*' />
                </Button>
                <p className='mb-0'>{t("Allowed JPG, GIF or PNG. Max size of 800kB", { ns: 'profile' })}</p>
              </div>
            </div>
          </div>
          <Row className='mt-2'>
            <Col sm='6' className='mb-1'>
              <Label className='form-label' for='firstName'>{t("Name")}</Label>
              <Input id='firstName' name='name' value={formData?.name} onChange={handleChange} />
              {errors['name'] && (
                <FormFeedback className='d-flex justify-content-start'>
                  {errors['name']}
                </FormFeedback>
              )}
            </Col>
            <Col sm='6' className='mb-1'>
              <Label className='form-label' for='emailInput'>{t("Email")}</Label>
              <Input id='emailInput' type='email' name='email' value={formData?.email} onChange={handleChange} />
              {errors['email'] && (
                <FormFeedback className='d-flex justify-content-start' >
                  {errors['email']}
                </FormFeedback>
              )}
            </Col>
            <Col sm='6' className='mb-1'>
              <Label className='form-label' for='gender'>{t("Gender", { ns: 'profile' })}</Label>
              <CreatableSelect
                options={options}
                className='react-select text-start'
                classNamePrefix='select'
                value={options.find(option => option.value === (formData.is_male ? '1' : '0'))}
                onChange={(selectedOption) =>
                  setFormData({ ...formData, is_male: selectedOption.value === '1' })
                }
                isClearable={false}
              />
            </Col>
            <Col sm='6' className='mb-1'>
              <Label className='form-label' for='birthDate'>{t("Birth date", { ns: 'profile' })}</Label>
              <Flatpickr
                className='form-control mb-1'
                placeholder={t('Birth Date', { ns: 'profile' })}
                options={{
                  dateFormat: 'Y-m-d'
                }}
                value={formData?.birth_date}
                onChange={(selectedDates, dateStr) => {
                  setFormData({ ...formData, birth_date: dateStr });
                }}
              />
            </Col>
            <Col className='mt-2' sm='12'>
              <Button
                type='submit'
                className='me-1 px-2 position-relative'
                color='primary'
                onClick={handleSubmit}
                disabled={updateLoading}
              >
                {updateLoading && (
                  <Spinner
                    color='white'
                    size='sm'
                    type='grow'
                    className='position-absolute top-50 start-50 translate-middle'
                  />
                )}
                <span className={updateLoading ? 'invisible' : ''}>
                  {t('Submit')}
                </span>
              </Button>
            </Col>

          </Row>
        </CardBody>
      </Card>
    </Fragment>
  )
}

export default AccountTab