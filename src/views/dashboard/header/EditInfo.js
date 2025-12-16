import React, { useState, useEffect } from "react";
import {
    Modal,
    ModalHeader,
    ModalBody,
    ModalFooter,
    Button,
    Form,
    Label,
    Input,
    Row,
    Col,
    Spinner
} from "reactstrap";
import { MapContainer, TileLayer, Marker, useMapEvents, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useUpdateServiceProviderMutation } from "../../../redux/rtkQuery/dashboard";
import markerIconPng from "leaflet/dist/images/marker-icon.png";
import markerShadowPng from "leaflet/dist/images/marker-shadow.png";
import { Upload, X } from "react-feather";
import SuccessAlert from "../../components/handleStatusCode/success";
import ErrorAlert from "../../components/handleStatusCode/error";
import { useTranslation } from "react-i18next";

// Marker icon
const markerIcon = new L.Icon({
    iconUrl: markerIconPng,
    shadowUrl: markerShadowPng,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
});

// Component to capture map clicks
const LocationPicker = ({ setFormValues }) => {
    useMapEvents({
        click(e) {
            setFormValues((prev) => ({
                ...prev,
                latitude: e.latlng.lat,
                longitude: e.latlng.lng,
            }));
        },
    });
    return null;
};

// Fix map resize issue inside modal
const ResizeMap = ({ isOpen }) => {
    const map = useMap();
    useEffect(() => {
        if (isOpen && map) {
            setTimeout(() => {
                map.invalidateSize();
            }, 100);
        }
    }, [isOpen, map]);
    return null;
};

const EditInfo = ({ profile, isOpen, toggle }) => {
    const { t, i18n } = useTranslation(['global', 'myStoreProfile']);

    const [formValues, setFormValues] = useState({
        description: profile.description || "",
        delete_logo: 0,
        logo: profile.logo_url || null,
        address: profile.address || "",
        longitude: profile.longitude || null,
        latitude: profile.latitude || null,
        is_active: profile.is_active ? 1 : 0,
        star_rating: profile.avg_rate || 1,
        delete_cover: 0,
        cover: profile.cover_url || null,
        old_password: "",
        new_password: "",
        new_password_confirmation: "",
    });

    const [updateServiceProvider, { isLoading, isSuccess, isError, error, data }] =
        useUpdateServiceProviderMutation();

    const position =
        formValues.latitude && formValues.longitude
            ? [parseFloat(formValues.latitude), parseFloat(formValues.longitude)]
            : [33.5138, 36.2765];

    const handleChange = (e) => {
        const { name, value, type, files, checked } = e.target;
        if (type === "file") {
            setFormValues({ ...formValues, [name]: files[0] });
        } else if (type === "checkbox") {
            setFormValues({ ...formValues, [name]: checked ? 1 : 0 });
        } else {
            setFormValues({ ...formValues, [name]: value });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append("_method", "PUT");
        formData.append("description", formValues.description);
        formData.append("delete_logo", formValues.delete_logo.toString());
        if (formValues.logo instanceof File) formData.append("logo", formValues.logo);
        formData.append("address", formValues.address);
        formData.append("longitude", formValues.longitude || "33.5138");
        formData.append("latitude", formValues.latitude || "36.2765");
        formData.append("is_active", formValues.is_active.toString());
        formData.append("star_rating", formValues.star_rating.toString());
        formData.append("delete_cover", formValues.delete_cover.toString());
        if (formValues.cover instanceof File) formData.append("cover", formValues.cover);

        formData.append("old_password", '');
        formData.append("new_password", '');
        formData.append("new_password_confirmation", '');

        // if (formValues.new_password) {
        //     if (!formValues.old_password) {
        //         return ErrorAlert({
        //             title: t("error"),
        //             body: t("Enter current password"),
        //             button: t("ok")
        //         });
        //     }
        //     formData.append("old_password", formValues.old_password);
        //     formData.append("new_password", formValues.new_password);
        //     formData.append(
        //         "new_password_confirmation",
        //         formValues.new_password_confirmation
        //     );
        // }

        try {
            await updateServiceProvider({ formData }).unwrap();
        } catch (err) {
            console.error("Update error:", err);
        }
    };

    useEffect(() => {
        if (isSuccess && data) {
            SuccessAlert({
                title: t("Success"),
                body: data?.message || t("Update Success"),
                position: "top-left",
            });
            toggle();
        }

        if (isError && error) {
            ErrorAlert({
                title: t("Error"),
                body: error?.data?.message || t("Update Failed"),
                button: t("ok")
            });
        }
    }, [isSuccess, isError, error]);

    const renderImagePreview = (fileOrUrl) => {
        if (!fileOrUrl) return null;
        if (typeof fileOrUrl === "string") {
            return fileOrUrl;
        } else {
            return URL.createObjectURL(fileOrUrl);
        }
    };

    return (
        <Modal isOpen={isOpen} toggle={toggle} size="lg" centered>
            <ModalHeader toggle={toggle}>{t("Edit Service Provider", { ns: 'myStoreProfile' })}</ModalHeader>
            <ModalBody style={{ minHeight: "400px", maxHeight: "80vh", overflowY: "auto" }}>
                <Form onSubmit={handleSubmit} style={{ height: "100%" }}>
                    <Row className="row-gap-fix">
                        <Col xs={12} md={6} className="d-flex flex-column gap-1">
                            <div>
                                <Label for="description">{t("Description")}</Label>
                                <Input
                                    type="textarea"
                                    name="description"
                                    id="description"
                                    minLength={30}
                                    required
                                    value={formValues.description}
                                    onChange={handleChange}
                                />
                            </div>

                            <div>
                                <Label for="address">{t("Address")}</Label>
                                <Input
                                    type="text"
                                    name="address"
                                    id="address"
                                    value={formValues.address}
                                    onChange={handleChange}
                                />
                            </div>

                            <div>
                                <Label for="star_rating">{t("Rating")}</Label>
                                <Input
                                    type="number"
                                    name="star_rating"
                                    id="star_rating"
                                    min="1"
                                    max="5"
                                    value={formValues.star_rating}
                                    onChange={handleChange}
                                />
                            </div>

                            {/* Image upload */}
                            <div className="d-flex flex-wrap gap-3">
                                <div>
                                    <Label for="logo">{t("Logo")}</Label>
                                    <div
                                        className="upload-box"
                                        onClick={() => document.getElementById("logo").click()}
                                    >
                                        {!formValues.logo ? (
                                            <div className="upload-placeholder">
                                                <Upload size={32} color="#555" />
                                                <div style={{ fontSize: "14px", marginTop: "5px" }}>{t("Upload Logo", { ns: 'myStoreProfile' })}</div>
                                            </div>
                                        ) : (
                                            <>
                                                <img
                                                    src={renderImagePreview(formValues.logo)}
                                                    alt="Logo Preview"
                                                    className="upload-preview"
                                                />
                                                <Button
                                                    size="sm"
                                                    color="light"
                                                    className="upload-remove-btn"
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        setFormValues((prev) => ({
                                                            ...prev,
                                                            logo: null,
                                                            delete_logo: 1,
                                                        }));
                                                    }}
                                                >
                                                    <X size={18} color="#d9534f" />
                                                </Button>
                                            </>
                                        )}
                                        <Input type="file" name="logo" id="logo" onChange={handleChange} style={{ display: "none" }} />
                                    </div>
                                </div>

                                <div>
                                    <Label for="cover">{t("Cover")}</Label>
                                    <div
                                        className="upload-box"
                                        onClick={() => document.getElementById("cover").click()}
                                    >
                                        {!formValues.cover ? (
                                            <div className="upload-placeholder">
                                                <Upload size={36} color="#555" />
                                                <div style={{ fontSize: "14px", marginTop: "5px" }}>{t("Upload Cover", { ns: 'myStoreProfile' })}</div>
                                            </div>
                                        ) : (
                                            <>
                                                <img
                                                    src={renderImagePreview(formValues.cover)}
                                                    alt="Cover Preview"
                                                    className="upload-preview"
                                                />
                                                <Button
                                                    size="sm"
                                                    color="light"
                                                    className="upload-remove-btn"
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        setFormValues((prev) => ({
                                                            ...prev,
                                                            cover: null,
                                                            delete_cover: 1,
                                                        }));
                                                    }}
                                                >
                                                    <X size={18} color="#d9534f" />
                                                </Button>
                                            </>
                                        )}
                                        <Input type="file" name="cover" id="cover" onChange={handleChange} style={{ display: "none" }} />
                                    </div>
                                </div>
                            </div>

                            <div check>
                                <Label check>
                                    <Input
                                        type="checkbox"
                                        name="is_active"
                                        checked={!!formValues.is_active}
                                        onChange={handleChange}
                                    />{" "}
                                    {t("Active")}
                                </Label>
                            </div>

                            {/* <div>
                                <Label for="old_password">{t("Current Password")}</Label>
                                <Input
                                    type="password"
                                    name="old_password"
                                    id="old_password"
                                    value={formValues.old_password}
                                    onChange={handleChange}
                                />
                            </div>

                            <div>
                                <Label for="new_password">{t("New Password")}</Label>
                                <Input
                                    type="password"
                                    name="new_password"
                                    id="new_password"
                                    value={formValues.new_password}
                                    onChange={handleChange}
                                />
                            </div>

                            <div>
                                <Label for="new_password_confirmation">{t("Confirm New Password")}</Label>
                                <Input
                                    type="password"
                                    name="new_password_confirmation"
                                    id="new_password_confirmation"
                                    value={formValues.new_password_confirmation}
                                    onChange={handleChange}
                                />
                            </div> */}
                        </Col>

                        <Col xs={12} md={6} dir='ltr'>
                            <MapContainer
                                dir='ltr'
                                scrollWheelZoom={false}
                                center={position}
                                zoom={13}
                                className="map-container"
                            >
                                <TileLayer
                                    attribution="&copy; OpenStreetMap contributors"
                                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                                />
                                <LocationPicker setFormValues={setFormValues} />
                                <Marker position={position} icon={markerIcon} />
                                <ResizeMap isOpen={isOpen} />
                            </MapContainer>
                        </Col>
                    </Row>
                </Form>
            </ModalBody>
            <ModalFooter>
                <Button color="secondary" onClick={toggle} className="me-2">
                    {t("Cancel")}
                </Button>
                <Button type="submit" color="primary" className="position-relative" onClick={handleSubmit} disabled={isLoading}>
                    {isLoading && (
                        <Spinner
                            color="white"
                            size="sm"
                            type="grow"
                            className="position-absolute top-50 start-50 translate-middle"
                        />
                    )}
                    <span className={isLoading ? "invisible" : ""}>{t("Submit")}</span>
                </Button>
            </ModalFooter>
        </Modal>
    );
};

export default EditInfo;
