import React, { useEffect, useState } from "react";
import { Card, CardBody, Row, Col } from "reactstrap";
import CreatableSelect from "react-select/creatable";
import { useTranslation } from "react-i18next";
import { selectThemeColors } from '@utils';
import Cleave from 'cleave.js/react'

const Filters = ({ onFiltersChange, filters }) => {
    const { t, i18n } = useTranslation(['global', 'products']);

    const [selectedCategory, setSelectedCategory] = useState(null);
    const [selectedSubcategory, setSelectedSubcategory] = useState(null);
    const [selectedPriceUnit, setSelectedPriceUnit] = useState(null);
    const [minPrice, setMinPrice] = useState('');
    const [maxPrice, setMaxPrice] = useState('');
    const [selectedCities, setSelectedCities] = useState([]);

    useEffect(() => {

        const cleanMinPrice = minPrice ? minPrice.replace(/,/g, '') : undefined;
        const cleanMaxPrice = maxPrice ? maxPrice.replace(/,/g, '') : undefined;

        const payload = {
            category_id: selectedCategory?.value || undefined,
            subcategory_id: selectedSubcategory?.value || undefined,
            price_type: selectedPriceUnit?.value || undefined,
            min_price: cleanMinPrice || undefined,
            max_price: cleanMaxPrice || undefined,
            city_id: selectedCities.length ? selectedCities.map(c => c.value) : undefined,
        };
        onFiltersChange(payload);
    }, [selectedCategory, selectedSubcategory, selectedPriceUnit, minPrice, maxPrice, selectedCities]);

    const subcategoriesOptions = selectedCategory
        ? filters.categories.find(cat => cat.id === selectedCategory.value)?.subcategories.map(sub => ({
            value: sub.id,
            label: sub.name
        })) || []
        : [];

    return (
        <Card>
            <CardBody>
                <Row className="gy-1">

                    <Col xs="12" sm="6" lg="4">
                        <CreatableSelect
                            options={filters?.categories?.map(cat => ({
                                value: cat.id,
                                label: cat.name
                            }))}
                            value={selectedCategory}
                            onChange={(option) => {
                                setSelectedCategory(option);
                                setSelectedSubcategory(null);
                            }}
                            className='react-select text-start'
                            classNamePrefix='select'
                            placeholder={t("Select Category")}
                            isClearable
                            theme={selectThemeColors}
                        />
                    </Col>

                    <Col xs="12" sm="6" lg="4">
                        <CreatableSelect
                            options={subcategoriesOptions}
                            value={selectedSubcategory}
                            onChange={setSelectedSubcategory}
                            className='react-select text-start'
                            classNamePrefix='select'
                            placeholder={t("Select Subcategory")}
                            isDisabled={!selectedCategory}
                            isClearable
                        />
                    </Col>

                    <Col xs="12" sm="6" lg="4">
                        <CreatableSelect
                            isMulti
                            options={filters?.cities?.map(city => ({ value: city.id, label: city.name }))}
                            value={selectedCities}
                            onChange={setSelectedCities}
                            className='react-select text-start'
                            classNamePrefix='select'
                            placeholder={t("Select cities")}
                            theme={selectThemeColors}
                        />
                    </Col>

                    <Col xs="12" sm="6" lg="4">
                        <CreatableSelect
                            options={[
                                { value: 'DLR', label: 'DLR' },
                                { value: 'SYP', label: 'SYP' }
                            ]}
                            value={selectedPriceUnit}
                            onChange={setSelectedPriceUnit}
                            className='react-select text-start'
                            classNamePrefix='select'
                            placeholder={t("Select price unit")}
                            isClearable
                            isDisabled={false}
                            formatCreateLabel={() => null}
                            theme={selectThemeColors}
                        />

                    </Col>

                    <Col xs="12" sm="6" lg="4">
                        <Cleave
                            className='form-control'
                            placeholder={t("Min price")}
                            value={minPrice}
                            options={{ numeral: true, numeralThousandsGroupStyle: 'thousand' }}
                            onChange={(e) => setMinPrice(e.target.value)}

                        />
                    </Col>

                    <Col xs="12" sm="6" lg="4">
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
