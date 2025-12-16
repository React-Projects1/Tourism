import React from 'react';
import { Button, Modal, ModalBody, Row, Col, Badge, Card, CardBody } from 'reactstrap';
import { useGetSubscriptionsActiveQuery } from '../../redux/rtkQuery/Plans';
import { Calendar, User, Briefcase, Info, ArrowRight } from 'react-feather';
import { useTranslation } from 'react-i18next';

const ActiveModal = ({ isOpen, toggle }) => {
    const { t, i18n } = useTranslation(['global', 'plans']);
    const { data, isLoading, isError } = useGetSubscriptionsActiveQuery();

    if (isLoading) return null;
    if (isError) return <div className="p-3 text-danger text-center">{t('Error loading data', { ns: 'plans' })}</div>;

    const subscription = data?.data;
    if (!subscription) return null;

    const { plan, service_provider, user, starts_at, ends_at, total_price, status } = subscription;


    const InfoCard = ({ icon, title, children }) => (
        <div className="p-2 border rounded-3 h-100 bg-white">
            <h6 className="text-muted mb-2 text-uppercase fw-bold small">
                {icon} {t(title)}
            </h6>
            {children}
        </div>
    );

    return (
        <Modal isOpen={isOpen} toggle={toggle} size="lg" centered className="modal-refer-earn">
            <div className="modal-header bg-transparent border-0 pb-0">
                <Button className="btn-close" color="none" onClick={toggle}></Button>
            </div>

            <ModalBody className="px-sm-2 pb-4">
                {/* Header */}
                <div className="text-center mb-2">
                    <div className="mb-1">
                        <Badge color='light-success' pill>
                            {status === 'active' ? t('Active Subscription', { ns: 'plans' }) : status.toUpperCase()}
                        </Badge></div>
                    <h2 className="fw-bolder text-primary">{t('Subscription Details', { ns: 'plans' })}</h2>
                    <p className="text-muted">{t('Overview of the contract and provided services', { ns: 'plans' })}</p>
                </div>

                <Row className="match-height gy-1">
                    {/* Plan Card */}
                    <Col md={12}>
                        <Card className="bg-light border-0 shadow-none mb-1">
                            <CardBody className="d-flex flex-column flex-md-row align-items-start align-items-md-center justify-content-between p-2">
                                {/* Left side: Plan name and info */}
                                <div className="d-flex flex-column flex-md-row align-items-start align-items-md-center">
                                    <div className="avatar avatar-tag bg-primary p-1 me-2 mb-2 mb-md-0">
                                        <Info size={24} className="text-white" />
                                    </div>
                                    <div>
                                        <h4 className="fw-bolder mb-1 text-primary">{plan?.name}</h4>
                                        <small className="text-muted d-block mb-1">{t('Current plan', { ns: 'plans' })}</small>

                                        {/* Additional Info */}
                                        <div className="d-flex flex-wrap gap-2">
                                            <Badge color="light-success">{t('Duration', { ns: 'plans' })}: {plan.duration} {t('days', { ns: 'plans' })}</Badge>
                                            <Badge color="light-warning">{t('Can Subscribe', { ns: 'plans' })}: {plan.can_subscribe ? t('Yes') : t('No')}</Badge>
                                            <Badge color="light-danger">{t('Discount', { ns: 'plans' })}: {plan.has_discount ? plan.discount : t('No')}</Badge>
                                        </div>
                                    </div>
                                </div>

                                {/* Right side: Price info */}
                                <div className="text-end mt-2 mt-md-0">
                                    <h4 className="fw-bolder mb-1">{total_price?.toLocaleString()} USD</h4>
                                    <small className="text-muted d-block mb-1">{t('Total Price', { ns: 'plans' })}</small>
                                    {/* Additional Prices */}
                                    <div className="d-flex flex-column gap-1">
                                        <span className="small text-muted">{t('Price SYP', { ns: 'plans' })}: {plan.price_syp?.toLocaleString()} SYP</span>
                                        <span className="small text-muted">{t('Discount Price', { ns: 'plans' })}: {plan.discount_price?.toLocaleString()} USD</span>
                                        <span className="small text-muted">{t('Discount Price SYP', { ns: 'plans' })}: {plan.discount_price_syp?.toLocaleString()} SYP</span>
                                    </div>
                                </div>
                            </CardBody>
                        </Card>
                    </Col>

                    {/* Service Provider */}
                    <Col sm={12} lg={6}>
                        <InfoCard icon={<Briefcase size={14} className="me-50" />} title="Service Provider">
                            <div className="d-flex align-items-center">
                                <img
                                    src={service_provider?.logo_url}
                                    alt="logo"
                                    className="rounded shadow-sm me-1"
                                    style={{ width: '55px', height: '55px', objectFit: 'cover', border: '2px solid #fff' }}
                                />
                                <div>
                                    <h6 className="fw-bolder mb-0">{service_provider?.name}</h6>
                                    <Badge color="light-secondary" className="mt-25">{service_provider?.category_name} / {service_provider?.subcategory_name}</Badge>
                                </div>
                            </div>
                        </InfoCard>
                    </Col>

                    {/* Subscriber */}
                    <Col sm={12} lg={6}>
                        <InfoCard icon={<User size={14} className="me-50" />} title="Subscriber">
                            <div className="d-flex align-items-center">
                                <img
                                    src={user?.avatar}
                                    alt="avatar"
                                    className="rounded-circle shadow-sm me-1"
                                    style={{ width: '55px', height: '55px', border: '2px solid #fff' }}
                                />
                                <div>
                                    <h6 className="fw-bolder mb-0">{user?.name}</h6>
                                    <small className="text-muted d-block">{user?.phone_number}</small>
                                </div>
                            </div>
                        </InfoCard>
                    </Col>

                    {/* Timeline */}
                    <Col xs={12}>
                        <div className="mt-2 p-2 bg-light rounded-3">
                            <Row className="align-items-center text-center">
                                <Col md={5}>
                                    <div className="p-1">
                                        <Calendar size={18} className="text-primary mb-50" />
                                        <h6 className="fw-bold mb-0">{t('Start Date', { ns: 'plans' })}</h6>
                                        <span className="text-secondary small">{starts_at}</span>
                                    </div>
                                </Col>
                                <Col md={2} className="d-none d-md-block">
                                    <ArrowRight className="text-muted" size={24} />
                                </Col>
                                <Col md={5}>
                                    <div className="p-1">
                                        <Calendar size={18} className="text-danger mb-50" />
                                        <h6 className="fw-bold mb-0">{t('End Date', { ns: 'plans' })}</h6>
                                        <span className="text-secondary small">{ends_at}</span>
                                    </div>
                                </Col>
                            </Row>
                        </div>
                    </Col>
                </Row>

                {/* Additional Details */}
                <div className="mt-3 px-1">
                    <h6 className="fw-bolder">
                        <Info size={16} className="me-50 text-primary" /> {t('Additional Details', { ns: 'plans' })}
                    </h6>
                    <div
                        className="text-muted small p-1 bg-light rounded"
                        style={{ fontSize: '10px' }}
                        dangerouslySetInnerHTML={{ __html: plan?.description }}
                    />

                </div>
            </ModalBody>
        </Modal>
    );
}

export default ActiveModal;
