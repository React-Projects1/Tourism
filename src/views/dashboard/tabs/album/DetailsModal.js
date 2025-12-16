import React, { useEffect, useState } from 'react'
import {
    Modal, ModalHeader, ModalBody,
    Row, Col, Spinner
} from 'reactstrap'
import { useTranslation } from 'react-i18next'
import { Info, Image as ImageIcon } from 'react-feather'

const DetailsModal = ({ isOpen, toggle, albumId, showAlbum, isLoading, error }) => {
    const { t } = useTranslation(['global', 'myStoreProfile'])
    const [album, setAlbum] = useState(null)
    const [mainImage, setMainImage] = useState(null)
    const [allImages, setAllImages] = useState([])

    useEffect(() => {
        if (albumId && isOpen) {
            showAlbum(albumId)
                .unwrap()
                .then(res => {
                    const albumData = res.data

                    setAlbum(albumData)

                    const media = albumData.media || []
                    if (media.length > 0) {
                        setMainImage(media[0].url)
                        setAllImages(media)
                    } else {
                        setMainImage(null)
                        setAllImages([])
                    }
                })
                .catch(err => console.error('Error fetching album details:', err))
        }
    }, [albumId, isOpen, showAlbum])

    return (
        <Modal isOpen={isOpen} toggle={toggle} size="lg" className="modal-dialog-centered">
            <ModalHeader toggle={toggle}>
                {t('Album Details', { ns: 'myStoreProfile' })}
            </ModalHeader>

            <ModalBody>
                {isLoading && (
                    <div className="py-5 text-center">
                        <Spinner type='grow' color="primary" />
                    </div>
                )}

                {error && (
                    <div className="py-5 text-center text-danger">
                        {t('Failed to load album details', { ns: 'myStoreProfile' })}
                    </div>
                )}

                {album && !isLoading && !error && (
                    <Row className="gy-3">
                        <Col xs="12" md="6">
                            {mainImage ? (
                                <div style={{
                                    position: 'relative',
                                    height: '500px',
                                    borderRadius: '8px',
                                    overflow: 'hidden'
                                }}>
                                    <img
                                        src={mainImage}
                                        alt={album.name}
                                        style={{
                                            width: '100%',
                                            height: '100%',
                                            objectFit: 'cover',
                                            borderRadius: '8px'
                                        }}
                                    />

                                    {allImages.length > 1 && (
                                        <div style={{
                                            position: 'absolute',
                                            bottom: '10px',
                                            left: '50%',
                                            transform: 'translateX(-50%)',
                                            backgroundColor: 'rgba(0,0,0,0.6)',
                                            padding: '5px 10px',
                                            borderRadius: '6px',
                                            maxWidth: '90%',
                                            display: 'flex',
                                            flexDirection: 'row',
                                            gap: '6px',
                                            overflowX: 'auto',
                                            scrollbarWidth: 'none',
                                            msOverflowStyle: 'none'
                                        }}>
                                            {allImages.map((media, index) => (
                                                <img
                                                    key={media.id || `thumb-${index}`}
                                                    src={media.url}
                                                    alt={`thumbnail-${index}`}
                                                    style={{
                                                        width: '50px',
                                                        height: '50px',
                                                        borderRadius: '4px',
                                                        objectFit: 'cover',
                                                        cursor: 'pointer',
                                                        border: mainImage === media.url ? '2px solid #007bff' : '1px solid #ccc',
                                                        flexShrink: 0
                                                    }}
                                                    onClick={() => setMainImage(media.url)}
                                                />
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <div className="text-center py-5 border rounded bg-light text-muted">
                                    {t('No media in this album', { ns: 'myStoreProfile' })}
                                </div>
                            )}
                        </Col>

                        <Col xs="12" md="6">
                            <div className="h-100 d-flex flex-column justify-content-between">
                                <div>
                                    <h6 className="text-primary d-flex align-items-center gap-1">
                                        <Info size={16} /> {t('Album Description', { ns: 'myStoreProfile' })}
                                    </h6>
                                    <p className='custom-scroll'
                                        style={{
                                            lineHeight: '1.6',
                                            wordBreak: 'break-word',
                                            whiteSpace: 'pre-wrap',
                                            height: '200px',
                                            overflowY: 'auto'
                                        }}
                                    >
                                        {album.description || album.description || t('No description available', { ns: 'myStoreProfile' })}
                                    </p>

                                    {allImages.length > 0 && (
                                        <>
                                            <hr />
                                            <div>
                                                <h6 className="text-primary d-flex align-items-center gap-1 mt-1">
                                                    <ImageIcon size={16} /> {t('Current Image Description', { ns: 'myStoreProfile' })}
                                                </h6>
                                                <p
                                                    style={{
                                                        height: '200px',
                                                        overflowY: 'auto',
                                                        lineHeight: '1.6',
                                                        wordBreak: 'break-word',
                                                        whiteSpace: 'pre-wrap'
                                                    }}
                                                >
                                                    {album.media.find(m => m.url === mainImage)?.description_encoded ||
                                                        album.media.find(m => m.url === mainImage)?.description ||
                                                        t('No description available', { ns: 'myStoreProfile' })}
                                                </p>
                                            </div>
                                        </>
                                    )}
                                </div>
                            </div>
                        </Col>

                    </Row>
                )}
            </ModalBody>
        </Modal>
    )
}

export default DetailsModal
