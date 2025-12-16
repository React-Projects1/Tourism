import React, { useState } from "react";
import { Card, CardBody, Modal, ModalHeader, ModalBody } from "reactstrap";
import { FileText, Users, Eye, Award, Layers } from "react-feather";
import { useTranslation } from "react-i18next";

const UserData = ({ profile }) => {
    const { t } = useTranslation(['global', 'myStoreProfile'])
    const [modalOpen, setModalOpen] = useState(false);
    const toggleModal = () => setModalOpen(!modalOpen);

    return (
        <>
            <Card className="shadow-sm border-0 rounded-3 mb-0 p-0 h-100 ">
                <CardBody className="d-flex flex-column gap-2 gap-lg-3 mb-2 mb-md-0  p-0 d-flex flex-column justify-content-center">

                    <div className="d-flex align-items-start">
                        <div><FileText className="text-secondary me-2" size={20} /></div>
                        <div>
                            <div className="fw-bold">{t("Description")}</div>
                            <div className="text-muted">{profile?.description || t("No description provided")}</div>
                        </div>
                    </div>

                    <div className="d-flex align-items-start">
                        <div>
                            <Users className="text-success me-2" size={20} />
                        </div>
                        <div>
                            <div className="fw-bold">{t("Reason for Joining")}</div>
                            <div className="text-muted">{profile?.join_reason || "-"}</div>
                        </div>
                    </div>

                    <div className="d-flex align-items-start">
                        <div>
                            <Eye className="text-info me-2" size={20} />
                        </div>
                        <div>
                            <div className="fw-bold">{t("Visibility Status")}</div>
                            <div className="text-muted">
                                {profile?.is_hidden
                                    ? `Hidden (${profile?.hidden_case || t("No reason provided")})`
                                    : t("Visible")}
                            </div>
                        </div>
                    </div>

                    <div className="d-flex align-items-start">
                        <div>
                            <Layers className="text-secondary me-2" size={20} />
                        </div>
                        <div>
                            <div className="fw-bold">{t("Plan")}</div>
                            <div className="text-muted">{profile?.plan?.name || "Free Plan"}</div>
                        </div>
                    </div>

                    {profile?.licence_url && (
                        <div
                            className="d-flex align-items-start cursor-pointer"
                            onClick={toggleModal}>
                            <div>
                                <Award className="text-warning me-2" size={20} />
                            </div>
                            <div>
                                <div className="fw-bold">{t("Certificate")}</div>
                                <div className="text-muted text-decoration-underline">
                                    {t("View Certificate")}
                                </div>
                            </div>
                        </div>
                    )}

                </CardBody>
            </Card>

            <Modal isOpen={modalOpen} toggle={toggleModal} centered size="lg">
                <ModalHeader toggle={toggleModal}>Certificate</ModalHeader>
                <ModalBody
                    className="p-0"
                    style={{
                        width: "100%",
                        height: "500px",
                        overflow: "hidden",
                    }}
                >
                    <img
                        src={profile?.licence_url}
                        alt="Certificate"
                        style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                            borderBottomLeftRadius: "0.3rem",
                            borderBottomRightRadius: "0.3rem"
                        }}
                    />
                </ModalBody>

            </Modal>
        </>
    );
};

export default UserData;
