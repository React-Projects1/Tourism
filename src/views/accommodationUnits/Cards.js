import React, { Fragment, useState } from "react";
import { Row, Col, Card, CardBody, CardText, CardImg, Button, InputGroup, InputGroupText, Badge, UncontrolledDropdown, DropdownToggle, DropdownMenu, DropdownItem } from "reactstrap";
import { Eye, Trash, Edit, MoreVertical, EyeOff } from "react-feather";
import { useTranslation } from "react-i18next";
import DetailsModal from "./DetailsModal";
import { useDeleteAccommodationUnitMutation, useHideAccommodationUnitMutation } from "../../redux/rtkQuery/AccommodationUnits";
import DeleteModal from "../components/MyModal/DeleteModal";
import HideModal from "../components/MyModal/HideModal";

const Cards = ({ units, handleEditClick }) => {
    const { t } = useTranslation();

    // RTK Query mutations
    const [deleteUnit, deleteState] = useDeleteAccommodationUnitMutation();
    const [hideUnit, hideState] = useHideAccommodationUnitMutation();

    const [selectedUnitId, setSelectedUnitId] = useState(null);
    const [modalOpen, setModalOpen] = useState(false);

    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [unitToDelete, setUnitToDelete] = useState(null);

    const [hideModalOpen, setHideModalOpen] = useState(false);
    const [unitToHide, setUnitToHide] = useState(null);

    const toggleShowModal = (unitId = null) => {
        setSelectedUnitId(unitId);
        setModalOpen(!modalOpen);
    };

    const toggleDeleteModal = (unit = null) => {
        setUnitToDelete(unit);
        setDeleteModalOpen(!deleteModalOpen);
    };

    const toggleHideModal = (unit = null) => {
        setUnitToHide(unit);
        setHideModalOpen(!hideModalOpen);
    };

    return (
        <Fragment>
            <Row className="match-height">
                {units.map((unit) => (
                    <Col md="4" xs="12" sm='6' key={unit.id}>
                        <Card>
                            <div className="position-relative">
                                <CardImg
                                    top
                                    src={unit.image_url}
                                    alt={unit.name}
                                    style={{ width: "100%", height: "200px", objectFit: "cover" }}
                                />
                                <div className="position-absolute top-0 end-0 w-100 d-flex justify-content-between align-items-center pt-1 px-1">

                                    <UncontrolledDropdown
                                        className="rounded-pill"
                                        style={{
                                            padding: '3px',
                                            backgroundColor: 'rgba(255, 255, 255, 0.2)',
                                        }}
                                    >
                                        <DropdownToggle tag="span">
                                            <MoreVertical className=' text-white' />
                                        </DropdownToggle>
                                        <DropdownMenu>
                                            <DropdownItem onClick={() => handleEditClick(unit.id)} className='w-100'>
                                                <Edit size={14} className="me-50" />
                                                <span className="align-middle">{t('Edit')}</span>
                                            </DropdownItem>
                                            <DropdownItem className='w-100' onClick={() => toggleHideModal(unit)}>
                                                <EyeOff size={14} className="me-50" />
                                                <span className="align-middle">{t('Hide')}</span>
                                            </DropdownItem>
                                        </DropdownMenu>
                                    </UncontrolledDropdown>

                                    {unit.is_reserved && (
                                        <Badge
                                            color="danger"
                                        >
                                            {t("Reserved")}
                                        </Badge>
                                    )}
                                </div>
                            </div>

                            <CardBody>
                                <h4 className="fw-bold d-flex justify-content-between align-items-center text-primary mb-1">
                                    {unit.name}
                                    <Badge
                                        color={unit.is_active ? "light-success" : "light-secondary"}
                                        className="fs-6"
                                    >
                                        {unit.is_active ? t("Active") : t("Inactive")}
                                    </Badge>
                                </h4>
                                <div>
                                    <div className="d-flex justify-content-between mb-1">
                                        <span className="text-muted">{t("Type")}:</span>
                                        <span>{unit.type_trans}</span>
                                    </div>
                                    <div className="d-flex justify-content-between mb-1">
                                        <span className="text-muted">{t("People")}:</span>
                                        <span>{unit.people_capacity}</span>
                                    </div>
                                    <div className="d-flex justify-content-between ">
                                        <span className="text-muted">{t("Price")}:</span>
                                        <span className="fw-bold">
                                            {unit.price.toLocaleString()} {unit.price_type}, {unit.price_trans_unit}
                                        </span>
                                    </div>
                                </div>
                            </CardBody>

                            <Row className='border-top text-center mx-0'>
                                <Col xs='6' className='border-end py-1 d-flex align-items-center justify-content-center gap-1 text-danger fw-bolder' style={{ cursor: "pointer" }} onClick={() => toggleDeleteModal(unit)}>
                                    <Trash size={16} />{t('Delete')}
                                </Col>
                                <Col xs='6' className='py-1 d-flex align-items-center justify-content-center gap-1 fw-bolder text-success' style={{ cursor: "pointer" }} onClick={() => toggleShowModal(unit.id)}>
                                    <Eye size={16} />{t('Details')}
                                </Col>
                            </Row>
                        </Card>
                    </Col>
                ))}
            </Row>

            <DetailsModal
                key={selectedUnitId}
                isOpen={modalOpen}
                toggle={() => toggleShowModal()}
                unitId={selectedUnitId}
            />

            <DeleteModal
                modalOpen={deleteModalOpen}
                toggleModal={toggleDeleteModal}
                item={unitToDelete}
                onDelete={deleteUnit}
                {...deleteState}
                entityName={t("Accommodation Unit", { ns: 'accommodationUnits' })}
            />

            <HideModal
                modalOpen={hideModalOpen}
                toggleModal={toggleHideModal}
                item={unitToHide}
                onHide={hideUnit}
                {...hideState}
                entityName={t("Accommodation Unit", { ns: 'accommodationUnits' })}
            />
        </Fragment>
    );
}
export default Cards;