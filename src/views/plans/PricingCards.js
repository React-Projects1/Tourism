import { Row, Col, Card, CardBody, Badge, Button } from 'reactstrap'
import { Check, Calendar, Clock } from 'react-feather'
import { useTranslation } from 'react-i18next';
import PaymentModal from './PaymentModal';
import { useState } from 'react';
import ActiveModal from './ActiveModal';

const PricingCards = ({ data }) => {
    const { t, i18n } = useTranslation(['global', 'plans']);

    const [isModalOpen, setIsModalOpen] = useState(false)
    const [isActiveModalOpen, setIsActiveModalOpen] = useState(false)
    const [selectedPlanId, setSelectedPlanId] = useState(null)


    const handleSelectPlan = (planId) => {
        setSelectedPlanId(planId)
        setIsModalOpen(true)
    }

    const handleActivePlan = (planId) => {
        setSelectedPlanId(planId)
        setIsActiveModalOpen(true)
    }

    return (
        <div className='pricing-wrapper py-2'>
            <Row className='justify-content-center g-2'>
                {data?.map(plan => {
                    const isFree = plan.price === 0;

                    return (
                        <Col key={plan.id} lg={4} md={6} sm={12}>
                            <Card className={`border-0  h-100 ${plan.can_subscribe ? '' : 'opacity-75'}`}
                                style={{ borderRadius: '16px', transition: 'all 0.3s ease' }}>

                                <CardBody className="p-3 d-flex flex-column">
                                    <div className="d-flex justify-content-between align-items-start mb-1">
                                        <div>
                                            <h5 className="fw-bolder mb-0">{plan.name}</h5>
                                        </div>
                                        {!plan.can_subscribe && (
                                            <Badge color="light-success" pill className="small">{t("Current", { ns: 'plans' })}</Badge>
                                        )}
                                    </div>

                                    <div className="text-center my-2 py-2 rounded-3 bg-light bg-opacity-50">
                                        <div className="d-flex justify-content-center align-items-baseline">
                                            <span className="h4 fw-bold text-primary mb-0">$</span>
                                            <span className="display-6 fw-bold text-primary mx-1">
                                                {plan.has_discount ? plan.discount_price.toLocaleString() : plan.price.toLocaleString()}
                                            </span>
                                            <span className="text-muted small">{isFree ? '' : t('/mo', { ns: 'plans' })}</span>
                                        </div>

                                        <div className="text-muted small mt-1" style={{ fontSize: '0.75rem' }}>
                                            {plan.has_discount ? plan.discount_price_syp.toLocaleString() : plan.price_syp.toLocaleString()} SYP
                                        </div>
                                    </div>

                                    <div className="flex-grow-1">
                                        <div className="d-flex align-items-center mb-2 small gap-1">
                                            <Clock size={14} className="text-primary" />
                                            <span className=" text-dark">
                                                {plan.duration === -1 ? t('Lifetime', { ns: 'plans' }) : `${plan.duration} ${t("Days", { ns: 'plans' })}`}
                                            </span>
                                        </div>

                                        {plan.true && (
                                            <div className="p-2 rounded-3 border border-dashed border-danger mb-2">
                                                <div className="d-flex justify-content-between align-items-center mb-1">
                                                    <Badge color="danger" className="px-2">-{plan.discount}%</Badge>
                                                    <span className="text-decoration-line-through text-muted small">${plan.price.toLocaleString()}</span>
                                                </div>
                                                <div className="extra-small text-muted d-flex align-items-center">
                                                    <Calendar size={12} className="me-1" />
                                                    Ends: {plan.discount_end_at}
                                                </div>
                                            </div>
                                        )}

                                        <div
                                            className="plan-description small text-secondary"
                                            dangerouslySetInnerHTML={{ __html: plan.description }}
                                        />
                                    </div>

                                    {plan.can_subscribe ? (
                                        <Button
                                            block
                                            size="md"
                                            color="outline-success"
                                            onClick={() => handleSelectPlan(plan.id)}
                                        >
                                            {t("Select Plan", { ns: 'plans' })}
                                        </Button>
                                    ) : (
                                        <Button
                                            block
                                            size="md"
                                            color="outline-success"
                                            onClick={() => handleActivePlan(plan.id)}
                                        >
                                            {t('View Current Plan', { ns: 'plans' })}
                                        </Button>
                                    )}


                                </CardBody>
                            </Card>
                        </Col>
                    )
                })}
            </Row>

            <PaymentModal
                isOpen={isModalOpen}
                toggle={() => setIsModalOpen(!isModalOpen)}
                planId={selectedPlanId}
            />

            <ActiveModal
                isOpen={isActiveModalOpen}
                toggle={() => setIsActiveModalOpen(!isActiveModalOpen)}
                planId={selectedPlanId}
            />


            <style>{`
                .extra-small { font-size: 0.8rem; }
                .border-dashed { border-style: dashed !important; }
                .pricing-wrapper .card:hover {
                    transform: translateY(-5px);
                    box-shadow: 0 10px 20px rgba(0,0,0,0.1) !important;
                }
                .plan-description h1, .plan-description h2, .plan-description h3 {
                    font-size: 1rem;
                    font-weight: bold;
                    margin-bottom: 0.5rem;
                }
                .plan-description ul {
                    padding-left: 0;
                    list-style: none;
                }
                .plan-description li {
                    position: relative;
                    padding-left: 20px;
                    margin-bottom: 5px;
                }
                .plan-description li::before {
                    content: '✓';
                    position: absolute;
                    left: 0;
                    color: #28c76f;
                }
            `}</style>
        </div>
    )
}

export default PricingCards;