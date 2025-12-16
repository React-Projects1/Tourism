import React from 'react';
import { Calendar, CheckCircle, DollarSign, Grid, Layers, Lock, Star, Tag, Users } from 'react-feather';
import { useTranslation } from 'react-i18next';
import { Badge, Col, Row } from 'reactstrap';

const Info = ({ unit }) => {
    const { t } = useTranslation(['global', 'accommodationUnits'])

    return (
        <>
            <Row className="gy-2 ">

                <Col md="6">
                    <div className="p-1 border rounded-3 bg-light bg-opacity-10">
                        <h6 className="text-muted mb-2 small fw-bolder text-uppercase">{t('Basic Info')}</h6>

                        <div className="d-flex justify-content-between align-items-center mb-2">
                            <span className="text-secondary small"><CheckCircle size={14} className="me-1 text-success" /> {t('Status')}</span>
                            <Badge pill color={unit?.is_active ? 'light-success' : 'light-danger'}>
                                {unit?.is_active ? t('Active') : t('Inactive')}
                            </Badge>
                        </div>

                        <div className="d-flex justify-content-between align-items-center mb-2">
                            <span className="text-secondary small"><DollarSign size={14} className="me-1 text-primary" /> {t('Price')}</span>
                            <span className="fw-bolder text-primary">
                                {unit?.price?.toLocaleString()} <small className="text-muted">{unit?.price_type}</small>
                            </span>
                        </div>

                        <div className="d-flex justify-content-between align-items-center mb-2">
                            <span className="text-secondary small"><Grid size={14} className="me-1 text-warning" /> {t('Category')}</span>
                            <span className="small fw-bold">{unit?.service_provider?.category_name}</span>
                        </div>

                        <div className="d-flex justify-content-between align-items-center">
                            <span className="text-secondary small"><Tag size={14} className="me-1 text-info" /> {t('Type')}</span>
                            <span className="small">{unit?.type_trans}</span>
                        </div>
                    </div>
                </Col>

                <Col md="6">
                    <div className="p-1 border rounded-3 bg-light bg-opacity-10 h-100">
                        <h6 className="text-muted mb-2 small fw-bolder text-uppercase">{t('Specifications')}</h6>

                        <div className="d-flex justify-content-between align-items-center mb-2">
                            <span className="text-secondary small"><Users size={14} className="me-1 text-info" /> {t('Capacity')}</span>
                            <span className="small fw-bold">{unit?.people_capacity || 0} {t('Person')}</span>
                        </div>

                        <div className="d-flex justify-content-between align-items-center mb-2">
                            <span className="text-secondary small"><Star size={14} className="me-1 text-warning" /> {t('Rating')}</span>
                            <div className="d-flex align-items-center">
                                <span className="fw-bold small me-1">{unit?.avg_rate}</span>
                                <Star size={12} fill="#ffc107" color="#ffc107" />
                                <small className="text-muted ms-1">({unit?.rates_count})</small>
                            </div>
                        </div>

                        <div className="d-flex justify-content-between align-items-center mb-2">
                            <span className="text-secondary small"><Lock size={14} className="me-1 text-danger" /> {t('Reserved')}</span>
                            <span className={`small fw-bold ${unit?.is_reserved ? 'text-danger' : 'text-success'}`}>
                                {unit?.is_reserved ? t('Yes') : t('No')}
                            </span>
                        </div>

                        <div className="d-flex justify-content-between align-items-center">
                            <span className="text-secondary small"><Layers size={14} className="me-1 text-secondary" /> {t('Features')}</span>
                            <span className="small text-truncate ms-2" style={{ maxWidth: '120px' }} title={unit?.features?.map(f => f.name).join(', ')}>
                                {unit?.features?.[0]?.name || t('None')}...
                            </span>
                        </div>
                    </div>
                </Col>

                <Col cols="12">
                    <div className="p-1 px-2 d-flex flex-wrap justify-content-between align-items-center bg-light rounded-2">
                        <div>
                            <Calendar size={14} className="me-1 text-secondary" />
                            <small className="text-muted me-2">{t('Created')}:</small>
                            <small className="fw-bold">{unit?.created_at}</small>
                        </div>
                        <div className="d-none d-md-block border-start h-100 mx-2"></div>
                        <div>
                            <Calendar size={14} className="me-1 text-secondary" />
                            <small className="text-muted me-2">{t('Updated')}:</small>
                            <small className="fw-bold">{unit?.updated_at}</small>
                        </div>
                    </div>
                </Col>
            </Row>
        </>
    );
}

export default Info;
