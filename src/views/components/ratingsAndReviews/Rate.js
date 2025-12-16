import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Star } from 'react-feather';
import { Col, Row, Progress } from 'reactstrap';

const Rate = ({ data = [] }) => {
    const { t } = useTranslation(['global', 'rate']);

    const stats = useMemo(() => {
        const fullData = [5, 4, 3, 2, 1].map(rating => {
            const found = data.find(d => Number(d.rate) === rating);
            return {
                rate: rating,
                count: found ? Number(found.count || 0) : 0
            };
        });

        const totalReviews = fullData.reduce((acc, curr) => acc + curr.count, 0);
        const sumPoints = fullData.reduce((acc, curr) => acc + (curr.count * curr.rate), 0);
        const average = totalReviews > 0 ? sumPoints / totalReviews : 0;

        const dataWithPercentages = fullData.map(item => ({
            ...item,
            percentage: totalReviews > 0 ? Math.round((item.count / totalReviews) * 100) : 0
        }));

        return { totalReviews, average, dataWithPercentages };
    }, [data]);

    const { totalReviews, average, dataWithPercentages } = stats;

    return (
        <div className="rate-compact-container p-1">
            <Row className="align-items-center border-bottom pb-2 g-0">

                <Col xs="4" className="text-center border-end">
                    <h2 className="fw-bolder mb-0" style={{ color: '#ff9f43', fontSize: '2.2rem' }}>
                        {average.toFixed(1)}
                    </h2>
                    <div className="d-flex justify-content-center my-1">
                        {[1, 2, 3, 4, 5].map(i => (
                            <Star
                                key={i}
                                size={14}
                                fill={i <= Math.round(average) ? '#ff9f43' : '#e1e1e1'}
                                stroke={i <= Math.round(average) ? '#ff9f43' : '#e1e1e1'}
                            />
                        ))}
                    </div>
                    <p className="text-muted mb-0" style={{ fontSize: '0.75rem' }}>
                        {totalReviews} {t('Reviews')}
                    </p>
                </Col>

                <Col xs="8" className="ps-2">
                    <div className="d-flex flex-column gap-1">
                        {dataWithPercentages.map(item => (
                            <div key={item.rate} className="d-flex align-items-center" style={{ lineHeight: 1 }}>

                                <div className="d-flex align-items-center me-1" style={{ minWidth: '65px' }}>
                                    {[...Array(item.rate)].map((_, index) => (
                                        <Star
                                            key={index}
                                            size={10}
                                            fill="#ff9f43"
                                            stroke="#ff9f43"
                                            className="me-[1px]"
                                        />
                                    ))}
                                </div>

                                <Progress
                                    className="flex-grow-1"
                                    value={item.percentage}
                                    style={{ height: '6px', backgroundColor: '#eeeeee', borderRadius: '4px' }}
                                    barClassName={item.percentage === 0 ? 'bg-transparent' : ''}
                                    color={
                                        item.percentage === 0 ? '' :
                                            item.rate >= 4 ? 'success' :
                                                item.rate === 3 ? 'warning' : 'danger'
                                    }
                                />

                                <span className="ms-1 text-muted text-end" style={{ minWidth: '35px', fontSize: '0.75rem' }}>
                                    {item.percentage}%
                                </span>
                            </div>
                        ))}
                    </div>
                </Col>
            </Row>
        </div>
    );
};

export default Rate;