import React from 'react';
import { Calendar, DollarSign, EyeOff, Grid, Heart, Star } from 'react-feather';
import { useTranslation } from 'react-i18next';
import Rating from 'react-rating';
import { Col, ListGroup, ListGroupItem, Row } from 'reactstrap';

const Info = ({ product }) => {
    const { t, i18n } = useTranslation(['global', 'products']);

    return (
        <>
            <Row className="d-flex flex-column">
                <Col>
                    <ListGroup flush>

                        <ListGroupItem className="d-flex justify-content-between align-items-center">
                            <div className="d-flex align-items-center">
                                <EyeOff size={16} className="me-2 text-danger" />
                                <strong>{t('Hidden Case')}:</strong>
                            </div>
                            <span>{product.hidden_case || t('Visible')}</span>
                        </ListGroupItem>

                        <ListGroupItem className="d-flex justify-content-between align-items-center">
                            <div className="d-flex align-items-center">
                                <Heart size={16} className="me-2 text-danger" />
                                <strong>{t('In Favorite')}:</strong>
                            </div>
                            <span>{product.in_favorite ? t('Yes') : t('No')}</span>
                        </ListGroupItem>

                        <ListGroupItem className="d-flex justify-content-between align-items-center flex-wrap">
                            <div className="d-flex align-items-center">
                                <Grid size={16} className="me-2 text-success" />
                                <strong>{t('Category')}:</strong>
                            </div>
                            <span className='ms-auto'>{product.service_provider?.category_name} - {product.service_provider?.subcategory_name}</span>
                        </ListGroupItem>

                        <ListGroupItem className="d-flex justify-content-between align-items-center flex-wrap">
                            <div className="d-flex align-items-center">
                                <DollarSign size={16} className="me-2 text-success" />
                                <strong>{t('Price')}:</strong>
                            </div>
                            <span className='ms-auto'>{product.price?.toLocaleString()} {product.price_type}</span>
                        </ListGroupItem>

                        <ListGroupItem className="d-flex justify-content-between align-items-center flex-wrap">
                            <div className="d-flex align-items-center">
                                <Star size={16} className="me-2 text-warning" />
                                <strong>{t('Rating')} | {t('Already Rated')}:</strong>
                            </div>
                            <div className="d-flex align-items-center ms-auto">
                                <Rating
                                    initialRating={product.avg_rate}
                                    readonly
                                    emptySymbol={<Star size={16} color="#ccc" />}
                                    fullSymbol={<Star size={16} color="#ffc107" />}
                                />
                                <span className="ms-1 text-muted">
                                    ({product.rates_count}) | {product.is_rated ? t('Yes') : t('No')}</span>
                            </div>
                        </ListGroupItem>

                        <ListGroupItem className="d-flex justify-content-between align-items-center flex-wrap">
                            <div className="d-flex align-items-center">
                                <Calendar size={16} className="me-2 text-secondary" />
                                <strong>{t('Sold At', { ns: 'products' })}:</strong>
                            </div>
                            <span className='ms-auto'>{product.sold_at || t('Not Sold')}</span>
                        </ListGroupItem>
                        <ListGroupItem className="d-flex justify-content-between align-items-center flex-wrap">
                        </ListGroupItem>

                    </ListGroup>

                </Col>
                <Col cols="12">
                    <div className="p-1 px-2 d-flex justify-content-between align-items-center bg-light rounded-2">
                        <div>
                            <Calendar size={14} className="me-1 text-secondary" />
                            <small className="text-muted me-2">{t('Created')}:</small>
                            <small className="fw-bold">{product?.created_at}</small>
                        </div>
                        <div className="d-none d-md-block border-start h-100 mx-2"></div>
                        <div>
                            <Calendar size={14} className="me-1 text-secondary" />
                            <small className="text-muted me-2">{t('Updated')}:</small>
                            <small className="fw-bold">{product?.updated_at}</small>
                        </div>
                    </div>
                </Col>
            </Row>
        </>
    );
}

export default Info;
