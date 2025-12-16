import React from 'react';
import { useTranslation } from 'react-i18next';
import {
    Col, Card, CardBody, CardImg, CardFooter,
    Badge, Row, UncontrolledDropdown, DropdownToggle, DropdownMenu, DropdownItem
} from 'reactstrap';
import {
    Users, Home, Star, Phone, CheckCircle, XCircle,
    Info, ArrowRight, MoreVertical, Clock
} from 'react-feather';
import { useAcceptBookingMutation, useEndBookingMutation, useRefuseBookingMutation } from '../../redux/rtkQuery/booking';


import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'

const MySwal = withReactContent(Swal)

const Cards = ({ item, status }) => {
    const { t } = useTranslation(['global', 'booking']);

    const [acceptBooking, { isLoading: acceptLoading }] = useAcceptBookingMutation();
    const [refuseBooking, { isLoading: refuseLoading }] = useRefuseBookingMutation();
    const [endBooking, { isLoading: endLoading }] = useEndBookingMutation();

    const showConfirmModal = ({ title, text, onConfirm }) => {
        MySwal.fire({
            title,
            text,
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: t('Confirm', { ns: 'booking' }),
            customClass: {
                confirmButton: 'btn btn-primary',
                cancelButton: 'btn btn-danger ms-1'
            },
            buttonsStyling: false
        }).then(async (result) => {
            if (result.value) {
                try {
                    await onConfirm()

                    MySwal.fire({
                        icon: 'success',
                        title: t('Done'),
                        customClass: {
                            confirmButton: 'btn btn-success'
                        }
                    })
                } catch (error) {
                    MySwal.fire({
                        icon: 'error',
                        title: t('Error'),
                        text: t('Something went wrong'),
                        customClass: {
                            confirmButton: 'btn btn-danger'
                        }
                    })
                }
            }
        })
    }

    const handleAccept = () => {
        showConfirmModal({
            title: t('Are you sure?', { ns: 'booking' }),
            text: t('Do you want to accept this booking?', { ns: 'booking' }),
            onConfirm: () => acceptBooking(item.id).unwrap()
        })
    }

    const handleRefuse = () => {
        showConfirmModal({
            title: t('Are you sure?', { ns: 'booking' }),
            text: t('Do you want to refuse this booking?', { ns: 'booking' }),
            onConfirm: () => refuseBooking(item.id).unwrap()
        })
    }

    const handleEnd = () => {
        showConfirmModal({
            title: t('Are you sure?', { ns: 'booking' }),
            text: t('Do you want to end this booking?', { ns: 'booking' }),
            onConfirm: () => endBooking(item.id).unwrap()
        })
    }

    return (
        <Col lg='4' md='6' className='mb-3'>
            <Card className='h-100 border-0 shadow-sm hover-shadow' style={{ borderRadius: '15px', transition: 'all 0.3s ease' }}>

                <div className='position-relative'>
                    <CardImg
                        top
                        src={item.accommodation?.image_url}
                        style={{ height: '180px', objectFit: 'cover', borderTopLeftRadius: '15px', borderTopRightRadius: '15px' }}
                    />

                    <div className='position-absolute top-0 start-0 p-1'>
                        <Badge color={status.color} className='rounded-pill shadow-sm py-50'>
                            {status.icon} <span className='ms-25'>{item.status_trans}</span>
                        </Badge>
                    </div>

                    <div className="position-absolute top-0 end-0 p-1">
                        {['pending', 'accepted'].includes(item.status) && (
                            <UncontrolledDropdown
                                className="rounded-pill"
                                style={{ padding: '3px', backgroundColor: 'rgba(255,255,255,0.2)' }}
                            >
                                <DropdownToggle tag="span">
                                    <MoreVertical className="text-white" />
                                </DropdownToggle>

                                <DropdownMenu end>
                                    {item.status === 'pending' && (
                                        <DropdownItem className="w-100" onClick={handleAccept}>
                                            <CheckCircle size={14} className="me-50 text-success" />
                                            {t('Accept', { ns: 'booking' })}
                                        </DropdownItem>
                                    )}

                                    {['pending'].includes(item.status) && (
                                        <DropdownItem className="w-100" onClick={handleRefuse}>
                                            <XCircle size={14} className="me-50 text-danger" />
                                            {t('Refuse', { ns: 'booking' })}
                                        </DropdownItem>
                                    )}

                                    {item.status === 'accepted' && (
                                        <DropdownItem className="w-100" onClick={handleEnd}>
                                            <CheckCircle size={14} className="me-50 text-primary" />
                                            {t('End Booking', { ns: 'booking' })}
                                        </DropdownItem>
                                    )}
                                </DropdownMenu>
                            </UncontrolledDropdown>
                        )}
                    </div>

                </div>

                <CardBody className='px-2 pt-1 pb-0'>
                    <div className='d-flex justify-content-between align-items-center mb-1'>
                        <div>
                            <h5 className='fw-bolder mb-0 text-dark'>{item.accommodation?.name}</h5>
                            <small className='text-muted d-flex align-items-center' style={{ gap: '5px' }}>
                                <Home size={12} /> {item.accommodation?.type_trans}
                            </small>
                        </div>
                        <div className='text-end text-warning d-flex align-items-center'>
                            <Star size={14} fill='currentColor' />
                            <span className='ms-25 fw-bold text-dark'>{item.accommodation?.avg_rate}</span>
                        </div>
                    </div>

                    <hr className='my-1 opacity-25' />

                    <Row className='mb-1 align-items-center'>
                        <Col xs='6' className='border-end'>
                            <div className='d-flex align-items-center'>
                                <img src={item.user?.avatar} className='rounded-circle me-75 border' width='35' height='35' />
                                <div className='overflow-hidden'>
                                    <small className='text-muted d-block'>{t('Customer', { ns: 'booking' })}</small>
                                    <h6 className='mb-0 text-truncate fw-bold'>{item.user?.name}</h6>
                                </div>
                            </div>
                        </Col>
                        <Col xs='6' className='ps-1'>
                            <div className='d-flex align-items-center text-end justify-content-end'>
                                <div className='me-75 overflow-hidden'>
                                    <small className='text-muted d-block'>{t('Provider', { ns: 'booking' })}</small>
                                    <h6 className='mb-0 text-truncate fw-bold text-primary'>{item.service_provider?.name}</h6>
                                </div>
                                <img src={item.service_provider?.logo_url} className='rounded border' width='35' height='35' />
                            </div>
                        </Col>
                    </Row>

                    <div className='bg-light p-1 rounded-3 mb-1'>
                        <Row className='text-center g-0'>
                            <Col xs='5'>
                                <small className='text-muted d-block'>{t('Check In', { ns: 'booking' })}</small>
                                <span className='fw-bolder small'>{item.from?.split(' ')[0]}</span>
                            </Col>
                            <Col xs='2' className='d-flex align-items-center justify-content-center'>
                                <ArrowRight size={14} className='text-muted' />
                            </Col>
                            <Col xs='5'>
                                <small className='text-muted d-block'>{t('Check Out', { ns: 'booking' })}</small>
                                <span className='fw-bolder small'>{item.to?.split(' ')[0]}</span>
                            </Col>
                        </Row>
                    </div>

                    <div className='d-flex justify-content-between align-items-end mb-2'>
                        <div className='d-flex align-items-center text-muted'>
                            <Phone size={14} className='me-25' />
                            <small dir="ltr">{item.user?.phone_number}</small>
                        </div>
                        <div className='text-end'>
                            <Badge color='light-success'>
                                {item.price_trans_unit} / {item.price} {item.price_type}
                            </Badge>
                        </div>
                    </div>
                </CardBody>

                <CardFooter className='bg-light border-0 py-1' style={{ borderBottomLeftRadius: '15px', borderBottomRightRadius: '15px' }}>
                    <div className='d-flex justify-content-between align-items-center'>
                        <div className='d-flex align-items-center'>
                            <Info size={14} className='text-muted me-25' />
                            <small className='text-muted'>{t('Created', { ns: 'booking' })}: {item.created_at?.split(' ')[0]}</small>
                        </div>
                        {status.date && (
                            <small className='fw-bold text-dark' style={{ fontSize: '11px' }}>
                                {status.dateLabel}: {status.date?.split(' ')[0]}
                            </small>
                        )}
                    </div>
                </CardFooter>
            </Card>
        </Col>
    );
};

export default Cards;
