import React, { Fragment, useState, useEffect } from 'react'
import {
    Modal, ModalHeader, ModalBody, Spinner,
    Row, Col, ListGroup, ListGroupItem, Badge,
    TabPane,
    TabContent,
    Card,
    Nav,
    NavItem,
    NavLink
} from 'reactstrap'
import Rating from 'react-rating'
import { useTranslation } from 'react-i18next'
import { useShowAccommodationUnitQuery } from '../../redux/rtkQuery/AccommodationUnits'
import defaultImg from '../../assets/images/base/default.png'
import { Info as InfoIcon, Star, } from 'react-feather'
import Info from './Info'
import Rate from '../components/ratingsAndReviews/Rate'
import Review from '../components/ratingsAndReviews/Review'

import { useGetRateAccommodationQuery, useGetRateQuery } from '../../redux/rtkQuery/rate'

const DetailsModal = ({ isOpen, toggle, unitId }) => {
    const { t } = useTranslation(['global', 'accommodationUnits'])

    const [active, setActive] = useState('1')

    const toggleTab = tab => {
        if (active !== tab) {
            setActive(tab)
        }
    }

    const [mainImage, setMainImage] = useState(defaultImg)
    const [allImages, setAllImages] = useState([]);

    const { data, isLoading, error } = useShowAccommodationUnitQuery(unitId, {
        skip: !unitId
    })

    const { data: rateResponse, isLoading: rateLoading, error: rateError } = useGetRateQuery(unitId, {
        skip: !unitId
    })

    const { data: rateAccommodationResponse, isLoading: rateAccommodationLoading, error: rateAccommodationError } = useGetRateAccommodationQuery(unitId, {
        skip: !unitId
    })


    const isLoadingRate = rateLoading || rateAccommodationLoading
    const isErrorRate = rateError || rateAccommodationError

    const unit = data?.data

    const rateData = rateResponse?.data || []
    const averageRate = rateResponse?.average || 0
    const totalReviews = rateResponse?.total_reviews || 0

    useEffect(() => {
        if (unit) {
            let images = []

            if (unit.image_url) {
                setMainImage(unit.image_url)
                images.push({ id: "main", url: unit.image_url })
            } else {
                setMainImage(defaultImg)
            }

            const thumbnails = unit.media?.filter(m => m.url !== unit.image_url) || []
            images = [...images, ...thumbnails]

            setAllImages(images)
        } else {
            setAllImages([])
            setMainImage(defaultImg)
        }
    }, [unit])

    const description = unit?.description_encoded || unit?.description || t('No description available')

    return (
        <Modal isOpen={isOpen} toggle={toggle} size="lg" className="modal-dialog-centered">
            <ModalHeader toggle={toggle}>
                {unit ? unit.name : t('Accommodation Details', { ns: 'accommodationUnits' })}
            </ModalHeader>

            <ModalBody>
                {isLoading && (
                    <div className="py-5 text-center">
                        <Spinner type="grow" color="primary" />
                    </div>
                )}

                {error && (
                    <div className="py-5 text-danger text-center">
                        {t('Failed to load accommodation details', { ns: 'accommodationUnits' })}
                    </div>
                )}

                {unit && !isLoading && !error && (
                    <Fragment>
                        <Row className="gy-3">
                            <Col xs="12" md="6">
                                <div style={{ position: 'relative', width: '100%', height: '300px', borderRadius: '8px', overflow: 'hidden' }}>

                                    <img
                                        src={mainImage}
                                        alt={unit.name}
                                        style={{
                                            width: '100%',
                                            height: '100%',
                                            objectFit: 'cover',
                                            borderRadius: '8px'
                                        }}
                                    />
                                    {allImages.length > 1 && (
                                        <div
                                            style={{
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
                                            }}
                                        >
                                            {allImages.map((m, index) => (
                                                <img
                                                    key={m.id || `thumb-${index}`}
                                                    src={m.url}
                                                    alt={`thumbnail ${index + 1}`}
                                                    style={{
                                                        width: '50px',
                                                        height: '50px',
                                                        borderRadius: '4px',
                                                        objectFit: 'cover',
                                                        cursor: 'pointer',
                                                        border: mainImage === m.url ? '2px solid #007bff' : '1px solid #ccc',
                                                        flexShrink: 0
                                                    }}
                                                    onClick={() => setMainImage(m.url)}
                                                />
                                            ))}
                                        </div>
                                    )}

                                </div>
                            </Col>

                            <Col xs="12" md="6">
                                <div className="d-flex align-items-center mb-2 gap-1">
                                    <img
                                        src={unit.service_provider?.logo_url || defaultImg}
                                        alt={unit.service_provider?.name || 'logo'}
                                        style={{
                                            width: '40px',
                                            height: '40px',
                                            borderRadius: '50%',
                                            objectFit: 'cover',
                                        }}
                                    />
                                    <h6 className="mb-0 fw-bold">
                                        {t('Store')}: {unit.service_provider?.name || t('Unknown')}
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
                                        {description}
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
                                    <Info unit={unit} />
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

                                            <Review data={rateAccommodationResponse?.data || []} />
                                        </>
                                    )}

                                </TabPane>

                            </TabContent>
                        </div>
                    </Fragment>
                )}
            </ModalBody>
        </Modal>
    )
}

export default DetailsModal