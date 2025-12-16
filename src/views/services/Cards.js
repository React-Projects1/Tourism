import React, { Fragment, useState } from 'react';
import { Eye, Trash, Star, MoreVertical, Edit, EyeOff } from 'react-feather';
import Rating from 'react-rating';
import {
    Card, CardBody, CardImg, CardText, Col, Row, Badge,
    Spinner, UncontrolledDropdown, DropdownToggle, DropdownMenu, DropdownItem
} from 'reactstrap';
import { useTranslation } from 'react-i18next';
import DetailsModal from './DetailsModal';
import EditModal from './EditModal';
import { useDeleteServiceMutation, useHideServiceMutation } from '../../redux/rtkQuery/services';
import DeleteModal from '../components/MyModal/DeleteModal';
import HideModal from '../components/MyModal/HideModal';


const Cards = ({ data, isLoading, error }) => {
    const { t } = useTranslation(['global', 'services']);

    // RTK Query mutations
    const [deleteService, deleteState] = useDeleteServiceMutation();
    const [hideService, hideState] = useHideServiceMutation();

    const [selectedServiceId, setSelectedServiceId] = useState(null);
    const [modalOpen, setModalOpen] = useState(false);

    const [editModalOpen, setEditModalOpen] = useState(false);
    const [editingService, setEditingService] = useState(null);

    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [serviceToDelete, setServiceToDelete] = useState(null);

    const [hideModalOpen, setHideModalOpen] = useState(false);
    const [serviceToHide, setServiceToHide] = useState(null);

    const toggleShowModal = (serviceId = null) => {
        setSelectedServiceId(serviceId);
        setModalOpen(!modalOpen);
    };

    const toggleEditModal = (service = null) => {
        setEditingService(service);
        setEditModalOpen(!editModalOpen);
    };

    const toggleDeleteModal = (service = null) => {
        setServiceToDelete(service);
        setDeleteModalOpen(!deleteModalOpen);
    };

    const toggleHideModal = (service = null) => {
        setServiceToHide(service);
        setHideModalOpen(!hideModalOpen);
    };


    if (isLoading) {
        return (
            <div className="text-center py-5">
                <Spinner color="primary" />
            </div>
        );
    }

    if (error) {
        return (
            <div className="text-center text-danger py-5">
                {t('Something went wrong while fetching services.', { ns: 'services' })}
            </div>
        );
    }

    const services = data || [];

    return (
        <Fragment>
            <Row className='d-flex justify-content-center'>
                {services.map((service) => (
                    <Col sm='6' md="5" lg='4' xs="12"  key={service.id}>
                        <Card>
                            <div className="position-relative">
                                <CardImg
                                    top
                                    src={service.image_url}
                                    alt={service.name}
                                    style={{ width: "100%", height: "250px", objectFit: "cover" }}
                                />

                                <UncontrolledDropdown
                                    className="position-absolute top-0 start-0 m-1 rounded-pill"
                                    style={{
                                        padding: '3px',
                                        backgroundColor: 'rgba(255, 255, 255, 0.2)',
                                    }}
                                >
                                    <DropdownToggle tag="span">
                                        <MoreVertical className=' text-white' />
                                    </DropdownToggle>
                                    <DropdownMenu>
                                        <DropdownItem onClick={() => toggleEditModal(service)} className='w-100'>
                                            <Edit size={14} className="me-50" />
                                            <span className="align-middle">{t('Edit')}</span>
                                        </DropdownItem>
                                        <DropdownItem className='w-100' onClick={() => toggleHideModal(service)} >
                                            <EyeOff size={14} className="me-50" />
                                            <span className="align-middle">{t('Hide')}</span>
                                        </DropdownItem>
                                    </DropdownMenu>
                                </UncontrolledDropdown>
                            </div>

                            <CardBody>
                                <h4 className="fw-bold d-flex justify-content-between align-items-center text-primary mb-1">
                                    {service.name}
                                    <Badge
                                        color={service.is_active ? "light-success" : "light-secondary"}
                                        className="fs-6"
                                    >
                                        {service.is_active ? "Active" : "Inactive"}
                                    </Badge>
                                </h4>

                                <CardText>
                                    <div className="d-flex justify-content-between mb-1">
                                        <span className="text-muted">{t("Category")}:</span>
                                        <span>{service.service_provider?.category_name || "-"}</span>
                                    </div>
                                    <div className="d-flex justify-content-between mb-1">
                                        <span className="text-muted">{t("Sub Category")}:</span>
                                        <span>{service.service_provider?.subcategory_name || "-"}</span>
                                    </div>

                                    <div className="d-flex justify-content-between align-items-center">
                                        <span className="text-muted">{t("Rate")}:</span>
                                        <div className="d-flex align-items-center">
                                            <Rating
                                                initialRating={service.avg_rate || 0}
                                                readonly
                                                emptySymbol={<Star size={16} color="#ccc" />}
                                                fullSymbol={<Star size={16} color="#ffc107" />}
                                            />
                                            <span className="ms-1">({service.rates_count || 0})</span>
                                        </div>
                                    </div>
                                </CardText>

                            </CardBody>

                            <Row className="border-top text-center mx-0">
                                <Col
                                    xs="6"
                                    className="border-end py-1 d-flex align-items-center justify-content-center gap-1 text-danger fw-bolder"
                                    style={{ cursor: "pointer" }} onClick={() => toggleDeleteModal(service)}
                                >
                                    <Trash size={16} /> {t('Delete')}
                                </Col>
                                <Col
                                    xs="6"
                                    className="py-1 d-flex align-items-center justify-content-center gap-1 fw-bolder text-success"
                                    style={{ cursor: "pointer" }}
                                    onClick={() => toggleShowModal(service.id)}
                                >
                                    <Eye size={16} /> {t('Details')}
                                </Col>
                            </Row>
                        </Card>
                    </Col>
                ))}
            </Row>

            <DetailsModal
                isOpen={modalOpen}
                toggle={() => toggleShowModal()}
                serviceId={selectedServiceId}
            />

            <EditModal
                isOpen={editModalOpen}
                toggle={() => toggleEditModal()}
                service={editingService}
            />

            <DeleteModal
                modalOpen={deleteModalOpen}
                toggleModal={toggleDeleteModal}
                item={serviceToDelete}
                onDelete={deleteService}
                {...deleteState}
                entityName={t("Service", { ns: 'services' })}
            />

            <HideModal
                modalOpen={hideModalOpen}
                toggleModal={toggleHideModal}
                item={serviceToHide}
                onHide={hideService}
                {...hideState}
                entityName={t("Service", { ns: 'services' })}
            />

        </Fragment>
    );
};

export default Cards;
