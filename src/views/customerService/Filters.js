import React, { useEffect, useState } from "react";
import {
    Card,
    CardBody,
    Row,
    Col
} from "reactstrap";
import Select from 'react-select';
import CreatableSelect from "react-select/creatable";
import { selectThemeColors } from '@utils';
import { useTranslation } from 'react-i18next';
import Cleave from "cleave.js/react";

const Filters = ({ filters, setFiltersParams, setSearch }) => {
    const { t } = useTranslation();

    const handleTypeChange = (selected) => {
        setFiltersParams(prev => ({
            ...prev,
            type: selected?.value || ''   
        }));
    };

    const handleStatusChange = (selected) => {
        setFiltersParams(prev => ({
            ...prev,
            status: selected?.value || ''
        }));
    };

    const handleSearch = (e) => {
        setSearch(e.target.value);
    };

    return (
        <Card>
            <CardBody>
                <Row className="gy-1">

                    {/* Search */}
                    <Col xs="12" sm="6" lg="4">
                        <Cleave
                            className='form-control'
                            placeholder={t("Search...")}
                            onChange={handleSearch}
                        />
                    </Col>

                    {/* Types Select */}
                    <Col xs='12' sm='6' lg="4">
                        <Select
                            theme={selectThemeColors}
                            options={filters?.types?.map(item => ({
                                value: item.key,
                                label: item.value
                            }))}
                            className='react-select text-start'
                            classNamePrefix='select'
                            placeholder={t('Select type')}
                            isClearable
                            onChange={handleTypeChange}
                        />
                    </Col>

                    {/* Status Select */}
                    <Col xs='12' sm='6' lg="4">
                        <Select
                            theme={selectThemeColors}
                            options={filters?.status?.map(item => ({
                                value: item.key,
                                label: item.value
                            }))}
                            className='react-select text-start'
                            classNamePrefix='select'
                            placeholder={t('Select status')}
                            isClearable
                            onChange={handleStatusChange}
                        />
                    </Col>

                </Row>
            </CardBody>
        </Card>
    );
};

export default Filters;
