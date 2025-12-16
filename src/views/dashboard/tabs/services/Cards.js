import { Card, CardBody, CardImg, Badge, Row, Col, CardText } from "reactstrap";
import { useTranslation } from "react-i18next";
import Rating from "react-rating";
import { Heart, Star } from "react-feather";
import EmptyComponent from "../../../components/empty";

// ** Custom Hooks
import { useSkin } from '@hooks/useSkin'

export const Cards = ({ data, type }) => {
    const { t } = useTranslation(['global', 'myStoreProfile']);
    const { skin } = useSkin()

    return (
        <Row className="g-1">
            {
                !data?.length === 0 ? (
                    <EmptyComponent
                        type={isError ? 'error' : 'empty'}
                        title={isError ? t('Error') : t('No Data')}
                        body={isError ? t('Something went wrong while fetching Data') : t('No data added')}
                    />
                ) : (
                    <>
                        {data.map((item) => (
                            <Col md="6" sm="6" lg="4" key={item.id}>
                                <Card style={{
                                    borderRadius: "10px",
                                    boxShadow: "0 8px 20px rgba(0, 0, 0, 0.15)",
                                    border: skin === "dark" ? "1px solid #444" : "1px solid #e0e0e0"
                                }}>
                                    {type === "unit" && (
                                        <>
                                            <div className="position-relative">
                                                <CardImg
                                                    top
                                                    src={item.image_url}
                                                    alt={item.name}
                                                    style={{ width: "100%", height: "200px", objectFit: "cover" }}
                                                />
                                                <div className="position-absolute top-0 end-0 w-100 d-flex justify-content-between align-items-center pt-1 px-1">

                                                    {item.is_reserved && (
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
                                                    {item.name}
                                                    <Badge
                                                        color={item.is_active ? "light-success" : "light-secondary"}
                                                        className="fs-6"
                                                    >
                                                        {item.is_active ? t("Active") : t("Inactive")}
                                                    </Badge>
                                                </h4>
                                                <div>
                                                    <div className="d-flex justify-content-between mb-1">
                                                        <span className="text-muted">{t("Type")}:</span>
                                                        <span>{item.type_trans}</span>
                                                    </div>
                                                    <div className="d-flex justify-content-between mb-1">
                                                        <span className="text-muted">{t("People")}:</span>
                                                        <span>{item.people_capacity}</span>
                                                    </div>
                                                    <div className="d-flex justify-content-between ">
                                                        <span className="text-muted">{t("Price")}:</span>
                                                        <span className="fw-bold">
                                                            {item.price.toLocaleString()} {item.price_type}, {item.price_trans_unit}
                                                        </span>
                                                    </div>
                                                </div>
                                            </CardBody>
                                        </>
                                    )}

                                    {type === "service" && (
                                        <>
                                            <div className="position-relative">
                                                <CardImg
                                                    top
                                                    src={item.image_url}
                                                    alt={item.name}
                                                    style={{ width: "100%", height: "250px", objectFit: "cover" }}
                                                />
                                            </div>

                                            <CardBody>
                                                <h4 className="fw-bold d-flex justify-content-between align-items-center text-primary mb-1">
                                                    {item.name}
                                                    <Badge
                                                        color={item.is_active ? "light-success" : "light-secondary"}
                                                        className="fs-6"
                                                    >
                                                        {item.is_active ? "Active" : "Inactive"}
                                                    </Badge>
                                                </h4>

                                                <CardText>
                                                    <div className="d-flex justify-content-between mb-1">
                                                        <span className="text-muted">{t("Category")}:</span>
                                                        <span>{item.service_provider?.category_name || "-"}</span>
                                                    </div>
                                                    <div className="d-flex justify-content-between mb-1">
                                                        <span className="text-muted">{t("Sub Category")}:</span>
                                                        <span>{item.service_provider?.subcategory_name || "-"}</span>
                                                    </div>

                                                    <div className="d-flex justify-content-between align-items-center">
                                                        <span className="text-muted">{t("Rate")}:</span>
                                                        <div className="d-flex align-items-center">
                                                            <Rating
                                                                initialRating={item.avg_rate || 0}
                                                                readonly
                                                                emptySymbol={<Star size={16} color="#ccc" />}
                                                                fullSymbol={<Star size={16} color="#ffc107" />}
                                                            />
                                                            <span className="ms-1">({item.rates_count || 0})</span>
                                                        </div>
                                                    </div>
                                                </CardText>

                                            </CardBody>
                                        </>
                                    )}

                                    {type === "tour" && (
                                        <>
                                            <div className="position-relative">
                                                <CardImg
                                                    top
                                                    src={item.image_url}
                                                    alt={item.name}
                                                    style={{ width: "100%", height: "200px", objectFit: "cover" }}
                                                />
                                                <div className="position-absolute top-0 end-0 w-100 d-flex justify-content-between align-items-center pt-1 px-1">
                                                </div>
                                            </div>

                                            <CardBody>
                                                <div className="d-flex justify-content-between align-items-center mb-1">
                                                    <h5 className="fw-bold text-primary ">{item.name}</h5>

                                                    <span className="text-danger">
                                                        {item.in_favorite ? (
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
                                                            {item.price.toLocaleString()} {item.price_type}
                                                        </span>
                                                    </div>
                                                    <div className="d-flex justify-content-between align-items-center">
                                                        <span className="text-muted">{t("Rating")}:</span>
                                                        <div className="d-flex align-items-center gap-1">
                                                            <Rating
                                                                initialRating={item.avg_rate || 0}
                                                                readonly
                                                                emptySymbol={<Star size={16} color="#ccc" />}
                                                                fullSymbol={<Star size={16} color="#ffc107" />}
                                                            />
                                                            <span>({item.rates_count || 0})</span>
                                                        </div>
                                                    </div>
                                                    <div className="d-flex justify-content-between mt-1">
                                                        <span className="text-muted">{t("Date")}:</span>
                                                        <span>
                                                            {item.from.split(" ")[0]} → {item.to.split(" ")[0]}
                                                        </span>
                                                    </div>
                                                </CardText>
                                            </CardBody>
                                        </>
                                    )}

                                    {type === "product" && (
                                        <>
                                            <div className="position-relative">
                                                <CardImg
                                                    top
                                                    src={item.main_img}
                                                    alt={item.name}
                                                    style={{ width: "100%", height: "200px", objectFit: "cover" }}
                                                />
                                                <div className="position-absolute top-0 end-0 w-100 d-flex justify-content-between align-items-center pt-1 px-1">
                                                </div>
                                            </div>

                                            <CardBody>
                                                <div className='d-flex justify-content-between align-items-center mb-1'>
                                                    <h5 className="fw-bold text-primary ">{item.name}</h5>

                                                    <span className="text-danger">
                                                        {item.in_favorite ? (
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
                                                            {item.price.toLocaleString()} {item.price_type}
                                                        </span>
                                                    </div>
                                                    <div className="d-flex justify-content-between align-items-center">
                                                        <span className="text-muted">{t("Rating")}:</span>
                                                        <div className="d-flex align-items-center gap-1">
                                                            <Rating
                                                                initialRating={item.avg_rate || 0}
                                                                readonly
                                                                emptySymbol={<Star size={16} color="#ccc" />}
                                                                fullSymbol={<Star size={16} color="#ffc107" />}
                                                            />
                                                            <span>({item.rates_count || 0})</span>
                                                        </div>
                                                    </div>
                                                </CardText>
                                            </CardBody>
                                        </>
                                    )}
                                </Card>
                            </Col>
                        ))}
                    </>
                )
            }
        </Row>
    );
};
