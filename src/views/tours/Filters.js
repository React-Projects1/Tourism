import React, { useEffect, useRef, useState } from "react";
import {
    Card,
    CardBody,
    Row,
    Col,
    Input,
    Label
} from "reactstrap";
import Cleave from 'cleave.js/react'
import { useTranslation } from 'react-i18next';
import CreatableSelect from "react-select/creatable";
import { selectThemeColors } from '@utils';
import { useGetSystemQuery } from "../../redux/rtkQuery/system";
import { useDispatch } from "react-redux";

const Filters = ({ onFiltersChange }) => {
    const { t, i18n } = useTranslation(['global', 'tours']);

    const [selectedPriceUnit, setSelectedPriceUnit] = useState(null);
    const [minPrice, setMinPrice] = useState('');
    const [maxPrice, setMaxPrice] = useState('');
    const [selectedCities, setSelectedCities] = useState([]);

    const { data: citiesData, isLoading: citiesLoading } = useGetSystemQuery();

    useEffect(() => {
        const cleanMinPrice = minPrice ? minPrice.replace(/,/g, '') : undefined;
        const cleanMaxPrice = maxPrice ? maxPrice.replace(/,/g, '') : undefined;

        onFiltersChange({
            price_type: selectedPriceUnit?.value || undefined,
            min_price: cleanMinPrice || undefined,
            max_price: cleanMaxPrice || undefined,
            city_id: selectedCities.length ? selectedCities.map(c => c.value) : undefined,
        });
    }, [selectedPriceUnit, minPrice, maxPrice, selectedCities]);

    return (
        <Card>
            <CardBody>
                <Row className="gy-1">
                    <Col xs="12" sm="6" lg="3">
                        <CreatableSelect
                            isMulti
                            options={citiesData?.data?.map(city => ({
                                value: city.id,
                                label: city.name
                            }))}
                            value={selectedCities}
                            onChange={setSelectedCities}
                            className='react-select text-start'
                            classNamePrefix='select'
                            placeholder={t("Select cities")}
                            theme={selectThemeColors}
                        />
                    </Col>

                    <Col xs="12" sm="6" lg="3">
                        <CreatableSelect
                            options={[
                                { value: "SYP", label: "SYP" },
                                { value: "DLR", label: "DLR" }
                            ]}
                            value={selectedPriceUnit}
                            onChange={setSelectedPriceUnit}
                            className='react-select text-start'
                            classNamePrefix='select'
                            placeholder={t("Select price unit")}
                            isClearable
                        />
                    </Col>

                    <Col xs="12" sm="6" lg="3">
                        <Cleave
                            className='form-control'
                            placeholder={t("Min price")}
                            value={minPrice}
                            options={{ numeral: true, numeralThousandsGroupStyle: 'thousand' }}
                            onChange={(e) => setMinPrice(e.target.value)}
                        />
                    </Col>

                    <Col xs="12" sm="6" lg="3">
                        <Cleave
                            className='form-control'
                            placeholder={t("Max price")}
                            value={maxPrice}
                            options={{ numeral: true, numeralThousandsGroupStyle: 'thousand' }}
                            onChange={(e) => setMaxPrice(e.target.value)}
                        />
                    </Col>

                </Row>
            </CardBody>
        </Card>
    );
};

export default Filters;
