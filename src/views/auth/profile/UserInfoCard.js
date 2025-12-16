// ** React Imports
import { Fragment, useState } from 'react'

// ** Reactstrap Imports
import { Card, CardBody, Badge } from 'reactstrap'

// ** Styles
import '@styles/react/libs/react-select/_react-select.scss'
import { useTranslation } from 'react-i18next'

// ** Default Avatar Image
import defaultImage from '@src/assets/images/base/default.png'

const UserInfoCard = ({ selectedUser }) => {
  const { t, i18n } = useTranslation(['global', 'profile'])


  // ** render user img
  const renderUserImg = () => {
    if (selectedUser !== null && selectedUser?.avatar) {
      return (
        <img
          height='110'
          width='110'
          alt='user-avatar'
          src={selectedUser?.avatar}
          className='rounded-pill mt-2 shadow-sm'
        />
      )
    }
  }

  return (
    <Fragment>
      <Card className='position-relative overflow-hidden'>
        {selectedUser?.ban?.is_banned && (
          <div
            className="ribbon position-absolute bg-danger text-white fw-bold text-center"
            style={{
              top: i18n.language == 'ar' ? '25px' : '35px',
              left: i18n.language == 'ar' ? '-35px' : '-40px',
              padding: '3px 50px',
              transform: 'rotate(-40deg)',
              boxShadow: '0 2px 5px rgba(0,0,0,0.2)',
              zIndex: 10
            }}
          >
            <small style={{ fontSize: '12px' }}>{t('Banned Account', { ns: 'profile' })}</small>
          </div>
        )}

        <CardBody>
          <div className='user-avatar-section'>
            <div className='d-flex align-items-center flex-column'>
              {renderUserImg()}
              <div className='d-flex flex-column align-items-center text-center'>
                <div className='user-info'>
                  <h4 style={{padding:'10px 0'}}>{selectedUser?.name}</h4>
                  <div className='d-flex gap-1 flex-wrap mb-1'>
                    {selectedUser?.is_me ? (
                      <Badge color={'light-primary'} className='text-capitalize'>
                        {t('Your profile', { ns: 'profile' })}
                      </Badge>
                    ) : null}
                    {
                      selectedUser?.active_notifications ? (
                        <Badge color='light-info' className='text-capitalize'>
                          {t('Active Account', { ns: 'profile' })}
                        </Badge>
                      ) : null
                    }
                  </div>
                </div>
              </div>
            </div>
          </div>
          <h4 className='fw-bolder border-bottom pb-50 mb-1 text-primary'>{t('Details')}</h4>
          <div className='info-container'>
            {selectedUser !== null && (
              <ul className='list-unstyled'>
                <li className='mb-75'>
                  <span className='fw-bolder me-25'>{t('Email')}:</span>
                  <span>{selectedUser?.email === "" ? t("No entered email") : selectedUser?.email}</span>
                </li>

                <li className='mb-75'>
                  <span className='fw-bolder me-25'>{t('Phone number', { ns: 'profile' })}:</span>
                  <span dir='ltr'>{selectedUser?.phone_number}</span>
                </li>

                <li className='mb-75'>
                  <span className='fw-bolder me-25'>{t('Birth date', { ns: 'profile' })}:</span>
                  <span>{selectedUser?.birth_date === "" ? t("No entered birth date", { ns: 'profile' }) : selectedUser?.birth_date}</span>
                </li>

                <li className='mb-75'>
                  <span className='fw-bolder me-25'>{t('Gender', { ns: 'profile' })}:</span>
                  <span>{selectedUser?.is_male ? t('Male', { ns: 'profile' }) : t('Female', { ns: 'profile' })}</span>
                </li>

                <li className='mb-75'>
                  <span className='fw-bolder me-25'>{t('Join Date', { ns: 'profile' })}:</span>
                  <span>{selectedUser?.created_at?.slice(0, 10)}</span>
                </li>

                {selectedUser?.ban?.banned_until && (
                  <li className='mb-75'>
                    <span className='fw-bolder me-25'>{t('Banned Until', { ns: 'profile' })}:</span>
                    <span>{selectedUser?.ban?.banned_until || t('No date specified', { ns: 'profile' })}</span>
                  </li>
                )}

                {selectedUser?.ban?.ban_reason && (
                  <li className='mb-75'>
                    <span className='fw-bolder me-25'>{t('Ban Reason', { ns: 'profile' })}:</span>
                    <span>{selectedUser?.ban?.ban_reason || t('No reason specified', { ns: 'profile' })}</span>
                  </li>
                )}
              </ul>
            )}
          </div>

          {true && (
            <div className='mt-2'>
              <h4 className='fw-bolder border-bottom pb-50 my-1 text-primary'>{t('Service Provider Details', { ns: 'profile' })}</h4>
              <div className='info-provider'>
                <ul className='list-unstyled'>
                  <li className='d-flex align-items-center gap-2 mb-1'>
                    <div style={{ height: '50px', width: '50px' }}>
                      <img
                        alt='logo'
                        src={selectedUser?.service_provider?.logo_url || defaultImage}
                        className='img-fluid rounded-circle w-100 h-100'
                      />
                    </div>
                    <span dir='ltr' className='fw-bolder'>
                      {selectedUser?.service_provider?.name || t('No service provider', { ns: 'profile' })}
                    </span>
                  </li>

                  <li className='mb-75'>
                    <span className='fw-bolder me-25'>{t('Category Name', { ns: 'profile' })}:</span>
                    <span dir='ltr'>{selectedUser?.service_provider?.category_name || t('No Category Name', { ns: 'profile' })}</span>
                  </li>

                  <li className='mb-75'>
                    <span className='fw-bolder me-25'>{t('Subcategory Name', { ns: 'profile' })}:</span>
                    <span dir='ltr'>{selectedUser?.service_provider?.subcategory_name || t('No Subcategory Name', { ns: 'profile' })}</span>
                  </li>
                </ul>
              </div>
            </div>
          )}
        </CardBody>
      </Card>
    </Fragment>
  )
}

export default UserInfoCard