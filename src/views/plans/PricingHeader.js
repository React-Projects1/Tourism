// ** Reactstrap Imports
import { useState } from 'react'
import { Button, Input } from 'reactstrap'
import LogModal from './LogModal'
import { useTranslation } from 'react-i18next';

const PricingHeader = () => {
  const { t, i18n } = useTranslation(['global', 'plans']);
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <div className='text-center'>
      <h1 className='mt-5'>{t('Plans', { ns: 'plans' })}</h1>
      <p className='mb-2 pb-75'>
        {t("Choose the plan that suits you and enjoy the best features to manage your account and get the most out of our services.", { ns: 'plans'})}
      </p>
      <div className='d-flex align-items-center justify-content-center mb-2 pb-50'>
        <Button

          size="md"
          color="outline-success"
          onClick={() => setIsModalOpen(true)}
        >
          {t('Subscription Log', { ns: 'plans' })}
        </Button>

        <LogModal
          isOpen={isModalOpen}
          toggle={() => setIsModalOpen(!isModalOpen)} />
      </div>
    </div>
  )
}

export default PricingHeader
