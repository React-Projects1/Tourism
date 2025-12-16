import React from 'react';
import { Modal, ModalBody } from 'reactstrap';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation } from 'swiper';

const MediaModal = ({ isOpen, mediaList = [], activeIndex = 0, onClose }) => {
  return (
    <Modal isOpen={isOpen} toggle={onClose} centered size="lg">
      <ModalBody className="p-0" style={{ maxHeight: '90vh' }}>
        <Swiper
          navigation
          modules={[Navigation]}
          initialSlide={activeIndex}
          onSlideChange={(swiper) => {}}
          style={{ width: '100%', height: '100%' }}
        >
          {mediaList.map((item) => (
            <SwiperSlide key={item.id}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  width: '100%',
                  height: '500px',
                }}
              >
                <img
                  src={item.media_url}
                  alt="full"
                  style={{
                    maxWidth: '100%',
                    maxHeight: '100%',
                    objectFit: 'contain',
                  }}
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </ModalBody>
    </Modal>
  );
};

export default MediaModal;
