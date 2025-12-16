import React from 'react';
import { Calendar, CheckCircle, EyeOff, Grid, Layers, Star } from 'react-feather';
import { useTranslation } from 'react-i18next';
import Rating from 'react-rating';
import { Badge, Col, ListGroup, ListGroupItem, Row } from 'reactstrap';

const Info = ({ service }) => {
    const { t } = useTranslation()

    return (
        <>
            <Row >
                <Col>
                    <ListGroup flush className="list-group-alt">
                        <ListGroupItem className="d-flex justify-content-between align-items-center">
                            <div className="d-flex align-items-center">
                                <CheckCircle
                                    size={16}
                                    className={service.is_active ? 'me-2 text-success' : 'me-2 text-danger'}
                                />
                                <strong>{t('Status')}:</strong>
                            </div>
                            <Badge color={service.is_active ? 'light-success' : 'light-secondary'}>
                                {service.is_active ? t('Active') : t('Inactive')}
                            </Badge>
                        </ListGroupItem>

                        <ListGroupItem className="d-flex justify-content-between align-items-center">
                            <div className="d-flex align-items-center">
                                <EyeOff size={16} className="me-2 text-danger" />
                                <strong>{t('Hidden Case')}:</strong>
                            </div>
                            <span>{service.hidden_case || t('Visible')}</span>
                        </ListGroupItem>

                        <ListGroupItem className="d-flex flex-wrap align-items-center">
                            <div className="d-flex align-items-center mb-1 mb-md-0">
                                <Star size={16} className="me-2 text-warning" />
                                <strong>{t('Rating')} | {t('Already Rated')}:</strong>
                            </div>
                            <div className="d-flex align-items-center ms-auto">
                                <Rating
                                    initialRating={service.avg_rate}
                                    readonly
                                    emptySymbol={<Star size={16} color="#ccc" />}
                                    fullSymbol={<Star size={16} color="#ffc107" />}
                                />
                                <span className="ms-1 text-muted">
                                    ({service.rates_count}) | {service.is_rated ? t('Yes') : t('No')}
                                </span>
                            </div>
                        </ListGroupItem>

                        <ListGroupItem className="d-flex justify-content-between align-items-center flex-wrap">
                            <div className="d-flex align-items-center mb-1 mb-md-0">
                                <Grid size={16} className="me-2 text-success" />
                                <strong>{t('Category')}:</strong>
                            </div>
                            <span className="text-muted ms-auto">
                                {service.service_provider?.category_name || '-'}
                            </span>
                        </ListGroupItem>

                        <ListGroupItem className="d-flex justify-content-between align-items-center">
                            <div className="d-flex align-items-center">
                                <Layers size={16} className="me-2 text-info" />
                                <strong>{t('Sub Category')}:</strong>
                            </div>
                            <span className="text-muted">
                                {service.service_provider?.subcategory_name || '-'}
                            </span>
                        </ListGroupItem>

                        <ListGroupItem className="d-flex justify-content-between align-items-center">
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
                            <small className="fw-bold">{service?.created_at}</small>
                        </div>
                        <div className="d-none d-md-block border-start h-100 mx-2"></div>
                        <div>
                            <Calendar size={14} className="me-1 text-secondary" />
                            <small className="text-muted me-2">{t('Updated')}:</small>
                            <small className="fw-bold">{service?.updated_at}</small>
                        </div>
                    </div>
                </Col>
            </Row>
        </>
    );
}

export default Info;
