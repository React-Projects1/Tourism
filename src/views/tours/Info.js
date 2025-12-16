import React from 'react';
import { Calendar, CheckCircle, DollarSign, EyeOff, Grid, Star } from 'react-feather';
import { useTranslation } from 'react-i18next';
import Rating from 'react-rating';
import { Badge, Col, ListGroup, ListGroupItem, Row } from 'reactstrap';

const Info = ({ tour }) => {
    const { t, i18n } = useTranslation(['global', 'tours']);

    return (
        <>

            <Row className="mt-1">
                <Col>
                    <ListGroup flush>

                        <ListGroupItem className="d-flex justify-content-between align-items-center ">
                            <div className="d-flex align-items-center">
                                <CheckCircle
                                    size={16}
                                    className={tour.is_active ? 'me-2 text-success' : 'me-2 text-danger'}
                                />
                                <strong>{t('Status')}:</strong>
                            </div>
                            <Badge color={tour.is_active ? 'light-success' : 'light-secondary'}>
                                {tour.is_active ? t('Active') : t('Inactive')}
                            </Badge>
                        </ListGroupItem>

                        <ListGroupItem className="d-flex justify-content-between align-items-center flex-wrap">
                            <div className="d-flex align-items-center">
                                <EyeOff size={16} className="me-2 text-danger" />
                                <strong>{t('Hidden Case')}:</strong>
                            </div>
                            <span className='ms-auto'>{tour.hidden_case || t('Visible')}</span>
                        </ListGroupItem>

                        <ListGroupItem className="d-flex justify-content-between align-items-center flex-wrap">
                            <div className="d-flex align-items-center">
                                <DollarSign size={16} className="me-2 text-success" />
                                <strong>{t('Price')}:</strong>
                            </div>
                            <span className='ms-auto'>{tour.price?.toLocaleString()} {tour.price_type}</span>
                        </ListGroupItem>

                        <ListGroupItem className="d-flex justify-content-between align-items-center flex-wrap">
                            <div className="d-flex align-items-center">
                                <Calendar size={16} className="me-2 text-secondary" />
                                <strong>{t('Happening Now')}:</strong>
                            </div>
                            <span className='ms-auto'>{tour.is_happen_now ? t('Yes') : t('No')}</span>
                        </ListGroupItem>

                        <ListGroupItem className="d-flex justify-content-between align-items-center flex-wrap">
                            <div className="d-flex align-items-center">
                                <Star size={16} className="me-2 text-warning" />
                                <strong>{t('Rating')} | {t('Already Rated')}:</strong>
                            </div>
                            <div className="d-flex align-items-center ms-auto">
                                <Rating
                                    initialRating={tour.avg_rate}
                                    readonly
                                    emptySymbol={<Star size={16} color="#ccc" />}
                                    fullSymbol={<Star size={16} color="#ffc107" />}
                                />
                                <span className="ms-1 text-muted">
                                    ({tour.rates_count}) | {tour.is_rated ? t('Yes') : t('No')}</span>
                            </div>
                        </ListGroupItem>

                        <ListGroupItem className="d-flex justify-content-between align-items-center flex-wrap">
                            <div className="d-flex align-items-center">
                                <Grid size={16} className="me-2 text-success" />
                                <strong>{t('Category')}:</strong>
                            </div>
                            <span className='ms-auto'>{tour.service_provider?.category_name} - {tour.service_provider?.subcategory_name}</span>
                        </ListGroupItem>

                        <ListGroupItem className="d-flex justify-content-between align-items-center flex-wrap">
                            <div className="d-flex align-items-center">
                                <Calendar size={16} className="me-2 text-secondary" />
                                <strong>{t('Date')}:</strong>
                            </div>
                            <span className='ms-auto'>{tour.from.split(" ")[0]} → {tour.to.split(" ")[0]}</span>
                        </ListGroupItem>

                        <ListGroupItem className="d-flex justify-content-between align-items-center flex-wrap">
                        </ListGroupItem>
                    </ListGroup>
                </Col>
            </Row>
            <Row>
                <Col cols="12">
                    <div className="p-1 px-2 d-flex justify-content-between align-items-center bg-light rounded-2">
                        <div>
                            <Calendar size={14} className="me-1 text-secondary" />
                            <small className="text-muted me-2">{t('Created')}:</small>
                            <small className="fw-bold">{tour?.created_at}</small>
                        </div>
                        <div className="d-none d-md-block border-start h-100 mx-2"></div>
                        <div>
                            <Calendar size={14} className="me-1 text-secondary" />
                            <small className="text-muted me-2">{t('Updated')}:</small>
                            <small className="fw-bold">{tour?.updated_at}</small>
                        </div>
                    </div>
                </Col>
            </Row>
        </>
    );
}

export default Info;
