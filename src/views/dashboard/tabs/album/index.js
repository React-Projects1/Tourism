import React, { useEffect, useState } from 'react';
import { Col, Row, Card, CardImg, UncontrolledDropdown, DropdownToggle, DropdownItem, DropdownMenu } from 'reactstrap';
import { Edit, MoreVertical, Eye, Trash } from 'react-feather';
import { useGetAlbumQuery, useShowAlbumMutation, useDeleteAlbumMutation } from '../../../../redux/rtkQuery/album';
import AddModal from './AddModal';
import EmptyComponent from '../../../components/empty';
import { useTranslation } from 'react-i18next';
import ReactPaginate from 'react-paginate';
import DetailsModal from './DetailsModal';
import EditModal from './EditModal';
import DeleteModal from '../../../components/MyModal/DeleteModal';
import { Fragment } from 'react';
import PagesSpinner from '../../../../@core/components/spinner/Fallback-spinner';

const Album = () => {
    const { t } = useTranslation(['global', 'myStoreProfile']);
    const userData = JSON.parse(localStorage.getItem("userData"));
    const serviceProviderId = userData?.service_provider_id;

    const [currentPage, setCurrentPage] = useState(0);
    const rowsPerPage = 9;

    const { data: albumsData, isLoading, isError } = useGetAlbumQuery({
        per_page: rowsPerPage,
        service_provider_id: serviceProviderId,
        page: currentPage + 1,
    });


    const [deleteImg, deleteState] = useDeleteAlbumMutation();
    const [showAlbum, { isLoading: showLoading, error }] = useShowAlbumMutation()


    const [selectedAlbumId, setSelectedAlbumId] = useState(null);
    const [modalOpen, setModalOpen] = useState(false);

    const [editModalOpen, setEditModalOpen] = useState(false);
    const [editingImg, setEditingImg] = useState(null);

    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [imgToDelete, setImgToDelete] = useState(null);

    const toggleShowModal = (albumId = null) => {
        setSelectedAlbumId(albumId);
        setModalOpen(!modalOpen);
    };

    const toggleEditModal = (img = null) => {
        setEditingImg(img);
        setEditModalOpen(!editModalOpen);
    };

    const toggleDeleteModal = (img = null) => {
        setImgToDelete(img);
        setDeleteModalOpen(!deleteModalOpen);
    };

    const handlePageClick = (page) => setCurrentPage(page.selected);

    const CustomPagination = () => {
        if (!albumsData?.pagination_data) return null;
        const { total, per_page } = albumsData.pagination_data;
        const pageCount = Math.ceil(total / per_page);
        if (pageCount === 0) return null;

        return (
            <ReactPaginate
                previousLabel=''
                nextLabel=''
                forcePage={currentPage}
                onPageChange={handlePageClick}
                pageCount={pageCount}
                breakLabel='...'
                pageRangeDisplayed={2}
                marginPagesDisplayed={2}
                activeClassName='active'
                pageClassName='page-item'
                nextLinkClassName='page-link'
                nextClassName='page-item next'
                previousClassName='page-item prev'
                previousLinkClassName='page-link'
                pageLinkClassName='page-link'
                breakClassName='page-item'
                breakLinkClassName='page-link'
                containerClassName='pagination react-paginate pagination-sm justify-content-center mt-1'
            />
        );
    };


    return (
        <Fragment>
            {isLoading ? (
                <PagesSpinner />
            ) : (
                <>
                    <div className='px-1'>
                        <AddModal />

                        {isError || !albumsData?.data || albumsData.data.length === 0 ? (
                            <EmptyComponent
                                type={isError ? 'error' : 'empty'}
                                title={isError ? t('Error') : t('No Data')}
                                body={isError ? t('Something went wrong while fetching Album', { ns: 'myStoreProfile' }) : t('No image added', { ns: 'myStoreProfile' })}
                            />
                        ) : (
                            <Row className="g-1">
                                {albumsData.data.map((album) => (
                                    <Col key={album.id} lg="4" md="6" sm="12">
                                        <Card className="position-relative overflow-hidden w-100 mb-0" style={{ height: '300px', cursor: 'pointer' }}>
                                            <CardImg
                                                src={album.media[0]?.url || ''}
                                                alt={`album-${album.id}`}
                                                className='w-100 h-100 cover-full'
                                            />
                                            <UncontrolledDropdown
                                                className="position-absolute top-0 start-0 m-1 rounded-pill"
                                                style={{ padding: '3px', backgroundColor: 'rgba(0, 0, 0, 0.3)' }}
                                            >
                                                <DropdownToggle tag="span">
                                                    <MoreVertical className='text-white' />
                                                </DropdownToggle>
                                                <DropdownMenu>
                                                    <DropdownItem onClick={() => toggleShowModal(album.id)} className='w-100'>
                                                        <Eye size={14} className="me-50" />
                                                        <span className="align-middle">{t('Details')}</span>
                                                    </DropdownItem>

                                                    <DropdownItem onClick={() => toggleEditModal(album)} className='w-100'>
                                                        <Edit size={14} className="me-50" />
                                                        <span className="align-middle">{t('Edit')}</span>
                                                    </DropdownItem>

                                                    <DropdownItem className='w-100' onClick={() => toggleDeleteModal(album)}>
                                                        <Trash size={14} className="me-50" />
                                                        <span className="align-middle">{t('Delete')}</span>
                                                    </DropdownItem>
                                                </DropdownMenu>
                                            </UncontrolledDropdown>
                                        </Card>
                                    </Col>
                                ))}

                                <div className='d-flex justify-content-center'>
                                    <CustomPagination />
                                </div>
                            </Row>
                        )}

                        <DetailsModal
                            isOpen={modalOpen}
                            toggle={() => toggleShowModal()}
                            albumId={selectedAlbumId}
                            showAlbum={showAlbum}
                            error={error}
                            isLoading={showLoading}
                        />

                        <EditModal
                            isOpen={editModalOpen}
                            toggle={() => toggleEditModal()}
                            img={editingImg}
                        />

                        <DeleteModal
                            modalOpen={deleteModalOpen}
                            toggleModal={toggleDeleteModal}
                            item={imgToDelete}
                            onDelete={deleteImg}
                            {...deleteState}
                            entityName={t("Image")}
                        />
                    </div>
                </>
            )}
        </Fragment>
    );
};

export default Album;
