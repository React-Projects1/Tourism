import { X } from 'react-feather';
import { Button, Card, CardImg, Col, Row } from 'reactstrap';
import { useGetMenuQuery } from '../../redux/rtkQuery/menu';
import { useState } from 'react';
import DeleteModal from './DeleteModal';
import EmptyComponent from '../components/empty';
import { useTranslation } from 'react-i18next';

const Cards = ({ data, isError }) => {
    const { t } = useTranslation();

    const [modalOpen, setModalOpen] = useState(false);
    const [selectedMenuItem, setSelectedMenuItem] = useState(null);

    const toggleModal = () => setModalOpen(!modalOpen);

    return (
        <div>
            <Row >
                {data?.map((item) => (
                    <Col lg="4" md="6" sm="12" key={item.id}>
                        <Card className="d-flex flex-column" style={{ minHeight: '300px' }}>
                            {item.type === "Image" && (
                                <CardImg
                                    top
                                    src={item.url}
                                    alt={`menu-${item.id}`}
                                    style={{ width: '100%', height: '265px', objectFit: 'cover' }}
                                />
                            )}
                            {item.type === "pdf" && (
                                <embed src={item.url} type="application/pdf" width="100%" height="265px" />
                            )}

                            <Button
                                className="py-1 d-flex justify-content-center align-items-center text-danger"
                                color="light"
                                style={{
                                    borderTopLeftRadius: 0,
                                    borderTopRightRadius: 0,
                                    borderBottomLeftRadius: '0.5rem',
                                    borderBottomRightRadius: '0.5rem'
                                }}
                                onClick={() => {
                                    setSelectedMenuItem(item);
                                    toggleModal();
                                }}
                            >
                                <X className="me-25" size={14} />
                                <span>{t('Remove')}</span>
                            </Button>
                        </Card>
                    </Col>
                ))}
            </Row>


            <DeleteModal
                modalOpen={modalOpen}
                toggleModal={toggleModal}
                menuItem={selectedMenuItem}
            />
        </div >
    );
};

export default Cards;
