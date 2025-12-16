import React, { Fragment, useState } from "react";
import {
    Row,
    Col,
    Card,
    CardBody,
    CardText,
    CardImg,
    UncontrolledDropdown,
    DropdownToggle,
    DropdownMenu,
    DropdownItem
} from "reactstrap";
import { Eye, Trash, Edit, MoreVertical, EyeOff, Star, Heart, Tag } from "react-feather";
import { useTranslation } from "react-i18next";
import Rating from "react-rating";
import {
    useDeleteTourMutation,
    useHideTourMutation
} from "../../redux/rtkQuery/tours";
import DeleteModal from "../components/MyModal/DeleteModal";
import HideModal from "../components/MyModal/HideModal";
import DetailsModal from "./DetailsModal";

const Cards = ({ products: tours, handleEditClick }) => {
    const { t, i18n } = useTranslation(['global', 'tours']);

    const [selectedTourId, setSelectedTourId] = useState(null);
    const [modalOpen, setModalOpen] = useState(false);

    // RTK Query mutations
    const [deleteTour, deleteState] = useDeleteTourMutation();
    const [hideTour, hideState] = useHideTourMutation();

    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [tourToDelete, setTourToDelete] = useState(null);

    const [hideModalOpen, setHideModalOpen] = useState(false);
    const [tourToHide, setTourToHide] = useState(null);

    // ** Toggle functions
    const toggleShowModal = (tourId = null) => {
        setSelectedTourId(tourId);
        setModalOpen(!modalOpen);
    };

    const toggleDeleteModal = (tour = null) => {
        setTourToDelete(tour);
        setDeleteModalOpen(!deleteModalOpen);
    };

    const toggleHideModal = (tour = null) => {
        setTourToHide(tour);
        setHideModalOpen(!hideModalOpen);
    };

    return (
        <Fragment>
            <Row className="match-height">
                {tours.map((tour) => (
                    <Col md="4" xs="12" sm="6" key={tour.id}>
                        <Card>
                            <div className="position-relative">
                                <CardImg
                                    top
                                    src={tour.image_url}
                                    alt={tour.name}
                                    style={{ width: "100%", height: "200px", objectFit: "cover" }}
                                />
                                <div className="position-absolute top-0 end-0 w-100 d-flex justify-content-between align-items-center pt-1 px-1">
                                    <UncontrolledDropdown
                                        className="rounded-pill"
                                        style={{
                                            padding: "3px",
                                            backgroundColor: "rgba(255, 255, 255, 0.2)",
                                        }}
                                    >
                                        <DropdownToggle tag="span">
                                            <MoreVertical className=" text-white" />
                                        </DropdownToggle>
                                        <DropdownMenu>
                                            <DropdownItem onClick={() => handleEditClick(tour.id)} className="w-100">
                                                <Edit size={14} className="me-50" />
                                                <span className="align-middle">{t("Edit")}</span>
                                            </DropdownItem>
                                            <DropdownItem className="w-100" onClick={() => toggleHideModal(tour)}>
                                                <EyeOff size={14} className="me-50" />
                                                <span className="align-middle">{t("Hide")}</span>
                                            </DropdownItem>
                                        </DropdownMenu>
                                    </UncontrolledDropdown>
                                </div>
                            </div>

                            <CardBody>
                                <div className="d-flex justify-content-between align-items-center mb-1">
                                    <h5 className="fw-bold text-primary ">{tour.name}</h5>

                                    <span className="text-danger">
                                        {tour.in_favorite ? (
                                            <Heart size={18} fill="currentColor" />
                                        ) : (
                                            <Heart size={18} />
                                        )}
                                    </span>
                                </div>
                                <CardText>
                                    <div className="d-flex justify-content-between mb-1">
                                        <span className="text-muted">{t("Price")}:</span>
                                        <span className="fw-bold">
                                            {tour.price.toLocaleString()} {tour.price_type}
                                        </span>
                                    </div>
                                    <div className="d-flex justify-content-between align-items-center">
                                        <span className="text-muted">{t("Rating")}:</span>
                                        <div className="d-flex align-items-center gap-1">
                                            <Rating
                                                initialRating={tour.avg_rate || 0}
                                                readonly
                                                emptySymbol={<Star size={16} color="#ccc" />}
                                                fullSymbol={<Star size={16} color="#ffc107" />}
                                            />
                                            <span>({tour.rates_count || 0})</span>
                                        </div>
                                    </div>
                                    <div className="d-flex justify-content-between mt-1">
                                        <span className="text-muted">{t("Date")}:</span>
                                        <span>
                                            {tour.from.split(" ")[0]} → {tour.to.split(" ")[0]}
                                        </span>
                                    </div>
                                </CardText>
                            </CardBody>

                            {/* Action Row */}
                            <Row className="border-top text-center mx-0">
                                <Col
                                    xs="6"
                                    className="border-end py-1 d-flex align-items-center justify-content-center gap-1 text-danger fw-bolder"
                                    style={{ cursor: "pointer" }}
                                    onClick={() => toggleDeleteModal(tour)}
                                >
                                    <Trash size={16} />
                                    {t("Delete")}
                                </Col>
                                <Col
                                    xs="6"
                                    className="py-1 d-flex align-items-center justify-content-center gap-1 fw-bolder text-success"
                                    style={{ cursor: "pointer" }}
                                    onClick={() => toggleShowModal(tour.id)}
                                >
                                    <Eye size={16} />
                                    {t("Details")}
                                </Col>
                            </Row>
                        </Card>
                    </Col>
                ))}
            </Row>

            <DetailsModal
                key={selectedTourId}
                isOpen={modalOpen}
                toggle={() => toggleShowModal()}
                tourId={selectedTourId}
            />

            <DeleteModal
                modalOpen={deleteModalOpen}
                toggleModal={toggleDeleteModal}
                item={tourToDelete}
                onDelete={deleteTour}
                {...deleteState}
                entityName="Tour"
            />

            <HideModal
                modalOpen={hideModalOpen}
                toggleModal={toggleHideModal}
                item={tourToHide}
                onHide={hideTour}
                {...hideState}
                entityName="Tour"
            />
        </Fragment>
    );
};

export default Cards;
