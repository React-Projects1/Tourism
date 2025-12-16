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
import { Eye, Trash, Edit, MoreVertical, EyeOff, Star, Heart, DollarSign, Tag } from "react-feather";
import { useTranslation } from "react-i18next";
import Rating from "react-rating";
import { useDeleteProductMutation, useHideProductMutation } from "../../redux/rtkQuery/products";
import DeleteModal from "../components/MyModal/DeleteModal";
import HideModal from "../components/MyModal/HideModal";
import DetailsModal from "./DetailsModal";
import SellModal from "../menu/SellModal";

const Cards = ({ products, handleEditClick }) => {
    const { t, i18n } = useTranslation(['global', 'products']);

    const [selectedProductId, setSelectedProductId] = useState(null);
    const [modalOpen, setModalOpen] = useState(false);

    const [deleteProduct, deleteState] = useDeleteProductMutation();
    const [hideProduct, hideState] = useHideProductMutation();

    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [productToDelete, setProductToDelete] = useState(null);

    const [hideModalOpen, setHideModalOpen] = useState(false);
    const [productToHide, setProductToHide] = useState(null);

    const [sellModalOpen, setSellModalOpen] = useState(false);
    const [productToSell, setProductToSell] = useState(null);

    // ** Toggle functions
    const toggleShowModal = (productId = null) => {
        setSelectedProductId(productId);
        setModalOpen(!modalOpen);
    };

    const toggleDeleteModal = (product = null) => {
        setProductToDelete(product);
        setDeleteModalOpen(!deleteModalOpen);
    };

    const toggleHideModal = (product = null) => {
        setProductToHide(product);
        setHideModalOpen(!hideModalOpen);
    };

    const toggleSellModal = (product = null) => {
        setProductToSell(product);
        setSellModalOpen(!sellModalOpen);
    };

    return (
        <Fragment>
            <Row className="match-height">
                {products.map((product) => (
                    <Col md="4" xs="12" sm="6" key={product.id}>
                        <Card>
                            <div className="position-relative">
                                <CardImg
                                    top
                                    src={product.main_img}
                                    alt={product.name}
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
                                            <DropdownItem onClick={() => handleEditClick(product.id)} className="w-100">
                                                <Edit size={14} className="me-50" />
                                                <span className="align-middle">{t("Edit")}</span>
                                            </DropdownItem>
                                            <DropdownItem className="w-100" onClick={() => toggleHideModal(product)}>
                                                <EyeOff size={14} className="me-50" />
                                                <span className="align-middle">{t("Hide")}</span>
                                            </DropdownItem>
                                        </DropdownMenu>
                                    </UncontrolledDropdown>
                                </div>
                            </div>

                            <CardBody>
                                <div className='d-flex justify-content-between align-items-center mb-1'>
                                    <h5 className="fw-bold text-primary ">{product.name}</h5>

                                    <span className="text-danger">
                                        {product.in_favorite ? (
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
                                            {product.price.toLocaleString()} {product.price_type}
                                        </span>
                                    </div>
                                    <div className="d-flex justify-content-between align-items-center">
                                        <span className="text-muted">{t("Rating")}:</span>
                                        <div className="d-flex align-items-center gap-1">
                                            <Rating
                                                initialRating={product.avg_rate || 0}
                                                readonly
                                                emptySymbol={<Star size={16} color="#ccc" />}
                                                fullSymbol={<Star size={16} color="#ffc107" />}
                                            />
                                            <span>({product.rates_count || 0})</span>
                                        </div>
                                    </div>
                                </CardText>
                            </CardBody>

                            {/* Action Row */}
                            <Row className="border-top text-center mx-0">
                                <Col
                                    xs="4"
                                    className="border-end py-1 d-flex align-items-center justify-content-center gap-1 text-danger fw-bolder"
                                    style={{ cursor: "pointer" }}
                                    onClick={() => toggleDeleteModal(product)}>
                                    <Trash size={16} />
                                    {t("Delete")}
                                </Col>
                                <Col
                                    xs="4"
                                    className="border-end py-1 d-flex align-items-center justify-content-center gap-1 fw-bolder text-success"
                                    style={{ cursor: "pointer" }}
                                    onClick={() => toggleShowModal(product.id)}
                                >
                                    <Eye size={16} />
                                    {t("Details")}
                                </Col>

                                <Col
                                    xs="4"
                                    className="py-1 d-flex align-items-center justify-content-center gap-1 fw-bolder text-warning"
                                    style={{ cursor: "pointer" }}
                                    onClick={() => toggleSellModal(product)}
                                >
                                    <Tag size={16} />
                                    <span>{t("Sell")}</span>
                                </Col>

                            </Row>
                        </Card>
                    </Col>
                ))}
            </Row>

            <DetailsModal
                key={selectedProductId}
                isOpen={modalOpen}
                toggle={() => toggleShowModal()}
                productId={selectedProductId}
            />

            <DeleteModal
                modalOpen={deleteModalOpen}
                toggleModal={toggleDeleteModal}
                item={productToDelete}
                onDelete={deleteProduct}
                {...deleteState}
                entityName={t("Product", { ns: 'products' })}
            />

            <HideModal
                modalOpen={hideModalOpen}
                toggleModal={toggleHideModal}
                item={productToHide}
                onHide={hideProduct}
                {...hideState}
                entityName={t("Product", { ns: 'products' })}
            />

            <SellModal
                modalOpen={sellModalOpen}
                toggleModal={toggleSellModal}
                product={productToSell}
            />
        </Fragment>
    );
};

export default Cards;
