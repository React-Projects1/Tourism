import {
    Modal,
    ModalHeader,
    ModalBody,
    ModalFooter,
    Button,
    FormGroup,
    Label,
    Spinner
} from 'reactstrap'
import { useState, useEffect, useRef } from 'react'
import CreatableSelect from 'react-select/creatable'
import { selectThemeColors } from '@utils'

// RTK Query
import {
    useGetPaymentProvidersQuery,
    useSubscribeMutation
} from '../../redux/rtkQuery/Plans'

// Alerts
import SuccessAlert from '../components/handleStatusCode/success'
import ErrorAlert from '../components/handleStatusCode/error'
import { useTranslation } from 'react-i18next'

const PaymentModal = ({ isOpen, toggle, planId }) => {
    const { t, i18n } = useTranslation(['global', 'plans']);

    const [provider, setProvider] = useState(null)
    const { data, isLoading } = useGetPaymentProvidersQuery()

    const [
        subscribe,
        {
            isLoading: isSubmitting,
            status,
            data: subscribeData,
            error: subscribeError
        }
    ] = useSubscribeMutation()

    const providerOptions =
        data?.data?.map(p => ({
            value: p.key,
            label: p.value
        })) || []

    const handleSubmit = async () => {
        if (!provider || !planId) return

        await subscribe({
            plan_id: planId,
            provider: provider.value
        })
    }

    const prevStatus = useRef(null)

    useEffect(() => {
        if (status === 'fulfilled' && prevStatus.current !== 'fulfilled') {
            SuccessAlert({
                title: t('Success'),
                body: t('Payment initialized successfully', { ns: 'plans' })
            })
            window.location.href = subscribeData?.data?.link
        }

        if (status === 'rejected' && prevStatus.current !== 'rejected') {
            ErrorAlert({
                title: t('Failed'),
                body: subscribeError?.data?.message || t('Something went wrong'),
                button: t('Done')
            })
        }

        prevStatus.current = status
    }, [status, subscribeData, subscribeError])

    return (
        <Modal isOpen={isOpen} toggle={toggle} centered>
            <ModalHeader toggle={toggle}>
                {t('Choose Payment Method', { ns: 'plans' })}
            </ModalHeader>

            <ModalBody>
                <FormGroup>
                    <Label>{t('Payment Provider', { ns: 'plans' })}</Label>

                    <CreatableSelect
                        theme={selectThemeColors}
                        options={providerOptions}
                        value={provider}
                        onChange={setProvider}
                        className="react-select text-start"
                        classNamePrefix="select"
                        placeholder={t("Select provider", { ns: 'plans' })}
                        isClearable
                        isLoading={isLoading}
                    />
                </FormGroup>
            </ModalBody>

            <ModalFooter>
                <Button color="secondary" outline onClick={toggle}>
                    {t('Cancel')}
                </Button>

                <Button
                    color="primary"
                    className="position-relative"
                    disabled={!provider || isSubmitting}
                    onClick={handleSubmit}
                >
                    {isSubmitting && (
                        <Spinner
                            color="white"
                            size="sm"
                            type="grow"
                            className="position-absolute top-50 start-50 translate-middle"
                        />
                    )}

                    <span className={isSubmitting ? 'invisible' : ''}>
                        {t('Confirm & Pay', { ns: 'plans' })}
                    </span>
                </Button>
            </ModalFooter>
        </Modal>
    )
}

export default PaymentModal
