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

const Filters = ({ onFiltersChange, filters }) => {
  const { t } = useTranslation();

  const [selectedTypes, setSelectedTypes] = useState(null);
  const [selectedFeatures, setSelectedFeatures] = useState([]);
  const [selectedPriceUnits, setSelectedPriceUnits] = useState(null);
  const [selectedCities, setSelectedCities] = useState([]);

  useEffect(() => {
    onFiltersChange({
      type: selectedTypes?.value || undefined,
      features: selectedFeatures.length ? JSON.stringify(selectedFeatures.map(f => f.value)) : undefined,
      price_unit: selectedPriceUnits?.value || undefined,
      city_id: selectedCities.length ? selectedCities.map(c => c.value) : undefined,
    });
  }, [selectedTypes, selectedFeatures, selectedPriceUnits, selectedCities]);

  return (
    <Card>
      <CardBody>
        <Row className="gy-1">
          <Col xs='12' sm='6' lg="3">
            <CreatableSelect
              theme={selectThemeColors}
              options={filters?.types?.map(type => ({ value: type.key, label: type.value }))}
              value={selectedTypes}
              onChange={setSelectedTypes}
              className='react-select text-start'
              classNamePrefix='select'
              placeholder={t('Select type')}
              isClearable
            />
          </Col>

          <Col xs='12' sm='6' lg="3">
            <CreatableSelect
              isMulti
              theme={selectThemeColors}
              options={filters?.features?.map(feature => ({ value: feature.id, label: feature.name }))}
              value={selectedFeatures}
              onChange={setSelectedFeatures}
              className='react-select text-start'
              classNamePrefix='select'
              placeholder={t('Select features')}
              isClearable
            />
          </Col>

          <Col xs='12' sm='6' lg="3">
            <CreatableSelect
              theme={selectThemeColors}
              options={filters?.price_units?.map(unit => ({ value: unit.key, label: unit.value }))}
              value={selectedPriceUnits}
              onChange={setSelectedPriceUnits}
              className='react-select text-start'
              classNamePrefix='select'
              placeholder={t('Select price unit')}
              isClearable
            />
          </Col>

          <Col xs='12' sm='6' lg="3">
            <CreatableSelect
              isMulti
              theme={selectThemeColors}
              options={filters?.cities?.map(city => ({ value: city.id, label: city.name }))}
              value={selectedCities}
              onChange={setSelectedCities}
              className='react-select text-start'
              classNamePrefix='select'
              placeholder={t('Select cities')}
              isClearable
            />
          </Col>
        </Row>
      </CardBody>
    </Card>
  );
};


export default Filters;