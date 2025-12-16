import React, { useEffect, useState } from 'react'
import {
    Modal, ModalHeader, ModalBody, Spinner,
    Row, Col,
    Nav,
    NavItem,
    NavLink,
    TabContent,
    TabPane
} from 'reactstrap'
import { Info as InfoIcon, Star } from 'react-feather'
import { useTranslation } from 'react-i18next'
import { useShowServiceMutation } from '../../redux/rtkQuery/services'
import Info from './Info'
import Rate from '../components/ratingsAndReviews/Rate'
import { useGetRateQuery, useGetRateServiceQuery } from '../../redux/rtkQuery/rate'
import Review from '../components/ratingsAndReviews/Review'

const DetailsModal = ({ isOpen, toggle, serviceId }) => {
    const { t } = useTranslation()
    const [active, setActive] = useState('1')

    const toggleTab = tab => {
        if (active !== tab) {
            setActive(tab)
        }
    }

    const [service, setService] = useState(null)
    const [showService, { isLoading, error }] = useShowServiceMutation()

    const { data: rateResponse, isLoading: rateLoading, error: rateError } = useGetRateQuery(serviceId, {
        skip: !serviceId
    })

    const { data: rateServiceResponse, isLoading: rateServiceLoading, error: rateServiceError } = useGetRateServiceQuery(serviceId, {
        skip: !serviceId
    })

    const isLoadingRate = rateLoading || rateServiceLoading
    const isErrorRate = rateError || rateServiceError

    const rateData = rateResponse?.data || []
    const averageRate = rateResponse?.average || 0
    const totalReviews = rateResponse?.total_reviews || 0

    useEffect(() => {
        if (serviceId && isOpen) {
            showService({ id: serviceId })
                .unwrap()
                .then((res) => setService(res.data))
                .catch((err) => console.error('Error fetching service details:', err))
        }
    }, [serviceId, isOpen, showService])

    return (
        <Modal isOpen={isOpen} toggle={toggle} size="lg" className="modal-dialog-centered">
            <ModalHeader toggle={toggle}>
                {service ? service.name : t('Service Details')}
            </ModalHeader>

            <ModalBody>
                {isLoading && (
                    <div className="py-5 text-center">
                        <Spinner type="grow" color="primary" />
                    </div>
                )}

                {error && (
                    <div className="py-5 text-danger text-center">
                        {t('Failed to load service details')}
                    </div>
                )}

                {service && !isLoading && !error && (
                    <>
                        <Row className="gy-3">
                            {/* العمود الخاص بالصورة */}
                            <Col xs="12" md="6">
                                <div style={{
                                    position: 'relative',
                                    width: '100%',
                                    height: '300px',
                                    borderRadius: '8px',
                                    overflow: 'hidden'
                                }}>
                                    <img
                                        src={service.image_url}
                                        alt={service.name}
                                        style={{
                                            width: '100%',
                                            height: '100%',
                                            objectFit: 'cover',
                                            borderRadius: '8px'
                                        }}
                                    />
                                    {/* إذا كانت هناك صور مصغرة */}
                                    {service.allImages?.length > 1 && (
                                        <div style={{
                                            position: 'absolute',
                                            bottom: '10px',
                                            left: '50%',
                                            transform: 'translateX(-50%)',
                                            backgroundColor: 'rgba(0,0,0,0.6)',
                                            padding: '5px 10px',
                                            borderRadius: '6px',
                                            maxWidth: '90%',
                                            display: 'flex',
                                            flexDirection: 'row',
                                            gap: '6px',
                                            overflowX: 'auto',
                                            scrollbarWidth: 'none',
                                            msOverflowStyle: 'none'
                                        }}>
                                            {service.allImages.map((img, i) => (
                                                <img
                                                    key={img.id || `thumb-${i}`}
                                                    src={img.url}
                                                    alt={`thumbnail-${i}`}
                                                    style={{
                                                        width: '50px',
                                                        height: '50px',
                                                        borderRadius: '4px',
                                                        objectFit: 'cover',
                                                        cursor: 'pointer',
                                                        border: service.image_url === img.url ? '2px solid #007bff' : '1px solid #ccc',
                                                        flexShrink: 0
                                                    }}
                                                    onClick={() => setService(prev => ({ ...prev, image_url: img.url }))}
                                                />
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </Col>

                            <Col xs="12" md="6">
                                <div className="d-flex align-items-center mb-2">
                                    {service.service_provider?.logo_url && (
                                        <img
                                            src={service.service_provider.logo_url}
                                            alt={service.service_provider.name}
                                            style={{
                                                width: '40px',
                                                height: '40px',
                                                borderRadius: '50%',
                                                objectFit: 'cover',
                                                marginRight: '10px'
                                            }}
                                        />
                                    )}
                                    <h6 className="mb-0 fw-bold">
                                        {t('Store')}: {service.service_provider?.name || '-'}
                                    </h6>
                                </div>

                                <div className="text-muted small mb-2">
                                    <div className="d-flex align-items-center mb-1">
                                        <InfoIcon size={18} className="me-1 text-primary" />
                                        <span className="fw-bolder fs-6 text-secondary">{t('Description')}:</span>
                                    </div>
                                    <p
                                        className="custom-scroll"
                                        style={{
                                            maxHeight: '200px',
                                            overflowY: 'auto',
                                            whiteSpace: 'pre-wrap'
                                        }}
                                    >
                                        {service.description || service.description_encoded}
                                    </p>
                                </div>
                            </Col>
                        </Row>

                        <div className='px-2 pt-1'>
                            <Nav tabs fill className=' border-bottom'>
                                <NavItem>
                                    <NavLink
                                        active={active === '1'}
                                        onClick={() => {
                                            toggleTab('1')
                                        }}
                                    >
                                        <InfoIcon size={16} className="me-50" />
                                        {t('Info')}
                                    </NavLink>
                                </NavItem>
                                <NavItem>
                                    <NavLink
                                        active={active === '2'}
                                        onClick={() => toggleTab('2')}
                                    >
                                        <Star size={16} className="me-50" />
                                        {t('Rate')}
                                    </NavLink>
                                </NavItem>
                            </Nav>
                            <TabContent className='py-50' activeTab={active}>
                                <TabPane tabId='1'>
                                    <Info service={service} />
                                </TabPane>
                                <TabPane tabId='2'>
                                    {isLoadingRate && (
                                        <div className="text-center py-2">
                                            <Spinner type="grow" color="primary" />
                                        </div>
                                    )}

                                    {isErrorRate && (
                                        <div className="text-danger text-center">
                                            {t('Failed to load rate')}
                                        </div>
                                    )}

                                    {!isLoadingRate && !isErrorRate && (
                                        <>
                                            <Rate
                                                data={rateData}
                                                average={averageRate}
                                                totalReviews={totalReviews}
                                            />

                                            <Review data={rateServiceResponse?.data || []} />
                                        </>
                                    )}

                                </TabPane>

                            </TabContent>
                        </div>
                    </>
                )}
            </ModalBody>
        </Modal>

    )
}

export default DetailsModal
