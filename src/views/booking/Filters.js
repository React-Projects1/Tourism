import React from 'react';
import { Card, CardBody, Row, Col } from 'reactstrap';
import Select from 'react-select';
import { useTranslation } from 'react-i18next';
import Flatpickr from 'react-flatpickr';
import 'flatpickr/dist/flatpickr.css';

const Filters = ({ filters, setFiltersParams }) => {
    const { t } = useTranslation(['global', 'booking']);

    const handleStatusChange = (selected) => {
        const values = selected ? selected.map(s => s.value) : [];
        setFiltersParams(prev => ({
            ...prev,
            status: values
        }));
    };

    const handleDateChange = (field, dates) => {
        const dateStr = dates.length > 0 ? dates[0].toISOString().split('T')[0] : '';
        setFiltersParams(prev => ({ ...prev, [field]: dateStr }));
    };

    return (
        <Card className="mb-1">
            <CardBody>
                <Row className="gy-1">
                    <Col xs='12' sm='6' lg="4">
                        <Select
                            isMulti
                            options={filters?.status?.map(item => ({ value: item.key, label: item.value }))}
                            className='react-select text-start'
                            classNamePrefix='select'
                            placeholder={t('Select status')}
                            isClearable
                            onChange={handleStatusChange}
                        />
                    </Col>

                    <Col xs='12' sm='6' lg="4">
                        <Flatpickr
                            className="form-control"
                            placeholder={t('From')}
                            options={{ dateFormat: 'Y-m-d', allowInput: true }}
                            onChange={(dates) => handleDateChange('from', dates)}
                        />
                    </Col>

                    <Col xs='12' sm='6' lg="4">
                        <Flatpickr
                            className="form-control"
                            placeholder={t('To')}
                            options={{ dateFormat: 'Y-m-d', allowInput: true }}
                            onChange={(dates) => handleDateChange('to', dates)}
                        />
                    </Col>
                </Row>
            </CardBody>
        </Card>
    );
};

export default Filters;