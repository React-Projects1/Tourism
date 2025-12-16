import { useState } from "react";
import {
    Users, Package, Star, Eye, EyeOff, AlignJustify
} from "react-feather";
import { useTranslation } from "react-i18next";
import {
    Card, CardImg, Collapse, Navbar, Badge, Button, UncontrolledTooltip
} from "reactstrap";

import avatarBlank from "../../../assets/images/base/avatar-blank.png";
import coverBlank from "../../../assets/images/base/cover-blank.svg";
import Rating from "react-rating";

const ProfileHeader = ({ profile }) => {
    const { t } = useTranslation();

    // ** States
    const [isOpen, setIsOpen] = useState(false);
    const toggle = () => setIsOpen(!isOpen);

    const [tooltipOpen, setTooltipOpen] = useState(false);
    const toggleTooltip = () => setTooltipOpen(!tooltipOpen);    

    return (
        <Card className="profile-header mb-2">
            <div className="position-relative ">
                <CardImg
                    src={profile?.cover_url || coverBlank}
                    alt="Cover Image"
                    top
                    style={{
                        width: "100%",
                        height: "250px",
                        objectFit: "cover",
                    }}
                />

                <div
                    id="hide-eye"
                    className="position-absolute d-flex align-items-center justify-content-center"
                    style={{
                        top: "12px",
                        right: "12px",
                        width: "30px",
                        height: "30px",
                        borderRadius: "50%",
                        background: "#ffffffcc",
                        backdropFilter: "blur(6px)",
                        cursor: "pointer",
                        boxShadow: "0 4px 12px rgba(0,0,0,0.15)"
                    }}
                >
                    {profile?.is_hidden ? (
                        <EyeOff size={20} color="#444" />
                    ) : (
                        <Eye size={20} color="#444" />
                    )}
                </div>

                {profile?.is_hidden && profile?.hidden_case && (
                    <UncontrolledTooltip
                        placement="top"
                        target="hide-eye"
                        isOpen={tooltipOpen}
                        toggle={toggleTooltip}
                    >
                        {profile.hidden_case}
                    </UncontrolledTooltip>
                )}
        
                <div className="profile-img-container d-flex align-items-center">
                    <div className="profile-img position-relative rounded-pill overflow-hidden">
                        <img
                            className="img-fluid rounded-pill "
                            src={profile?.logo_url || avatarBlank}
                            alt="Profile"
                        />
                    </div>

                    <div className="profile-title ms-3 d-none d-lg-block">
                        <h2 className="text-white">{profile?.name}</h2>
                        <p className="text-white mb-0 pb-1">
                            {profile?.category_name} - {profile?.subcategory_name}
                        </p>
                    </div>
                </div>
            </div>

            <div className="profile-header-nav ms-2 p-0">
                <Navbar
                    container={false}
                    className="justify-content-end justify-content-md-between w-100  px-1 m-0"
                    expand="lg"
                    light
                >
                    <Button
                        color=""
                        className="btn-icon navbar-toggler d-lg-none ms-auto"
                        onClick={toggle}
                    >
                        <AlignJustify size={14} />
                    </Button>

                    <Collapse isOpen={isOpen} navbar className="w-100">
                      <div className=" d-flex flex-column flex-lg-row justify-content-center justify-content-lg-between mt-0 w-100 profile-tabs-lg">

                            <div className="d-lg-none w-100 text-center">
                                <h4 className="text-dark mb-1 d-flex justify-content-center align-items-center gap-2">
                                    {profile?.name}

                                    <Badge
                                        color={profile?.is_active ? "light-success" : "light-secondary"}
                                        className="rounded-pill small"
                                    >
                                        {profile?.is_active ? t("Active") : t("Inactive")}
                                    </Badge>
                                </h4>
                                <p className="text-muted mb-2 small">
                                    {profile?.category_name} - {profile?.subcategory_name}
                                </p>
                            </div>
                            
                            <div className="d-flex flex-column flex-lg-row align-items-center justify-content-center align-items-lg-center justify-content-lg-start gap-2 w-100 text-center">
                                 <div className="d-flex align-items-center pe-lg-2 me-lg-2">
                                    <Users size={18} color="#0d6efd"  />
                                    <span className="mx-1 small">
                                        {profile?.followers_count} {t("Followers")}
                                    </span>
                                </div>

                                <div className="d-flex align-items-center pe-lg-2 me-lg-2">
                                    <Package size={18} color="#28a745"  />
                                    <span className="mx-1 small">
                                        {profile?.products_count} {t("Products")}
                                    </span>
                                </div>

                                <div className="d-flex align-items-center">
                                    <div className="d-flex align-items-center flex-wrap justify-content-center">
                                        <Rating
                                            initialRating={profile?.avg_rate || profile?.star_rating || 0}
                                            readonly
                                            emptySymbol={<Star size={14} color="#ddd" />}
                                            fullSymbol={<Star size={14} color="#f1c40f" fill="#f1c40f" />}
                                        />
                                        <span className="text-muted ms-1 small">
                                            ({(profile?.avg_rate || 0).toFixed(1)} {t("Average")}, {profile?.rates_count} {t("Rates")})
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-1 mt-md-0 d-none d-lg-block">
                                <Badge
                                    color={profile?.is_active ? "light-success" : "light-secondary"}
                                    className="rounded-pill small"
                                >
                                    {profile?.is_active ? t("Active") : t("Inactive")}
                                </Badge>
                            </div>
                        </div>
                    </Collapse>

                </Navbar>
            </div>
        </Card >
    );
};

export default ProfileHeader;