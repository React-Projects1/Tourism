import React, { useEffect, useRef, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { Card, CardBody, Button } from 'reactstrap';
import { MapPin } from 'react-feather';

import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';
import { useTranslation } from 'react-i18next';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

const Map = ({ profile }) => {
    const { t } = useTranslation(['global', 'myStoreProfile'])
    const mapRef = useRef();
    const containerRef = useRef();
    const [height, setHeight] = useState(400);

    const position = profile.latitude && profile.longitude
        ? [parseFloat(profile.latitude), parseFloat(profile.longitude)]
        : [33.4933, 36.3033];

    useEffect(() => {
        const userDataColumn = document.querySelector('.user-data-column');
        if (userDataColumn) {
            setHeight(userDataColumn.offsetHeight);
        }

        const timer = setTimeout(() => {
            if (mapRef.current) {
                mapRef.current.invalidateSize();
            }
        }, 500);

        window.addEventListener('resize', () => {
            if (userDataColumn) setHeight(userDataColumn.offsetHeight);
        });

        return () => clearTimeout(timer);
    }, [profile]);

    return (
        <div ref={containerRef} className="position-relative" style={{ zIndex: 0, isolation: 'isolate' }}>
            <Card className="overflow-hidden position-relative mb-0" style={{ height: height, zIndex: 0 }}>
                <CardBody className="p-0 position-relative" style={{ height: '100%', zIndex: 0 }}>
                    <div dir="ltr" style={{ height: '100%', width: '100%' }}>
                        <MapContainer
                            scrollWheelZoom={false}
                            center={position}
                            zoom={13}
                            style={{ height: '100%', width: '100%', zIndex: 0 }}
                            ref={mapRef}
                        >
                            <TileLayer
                                attribution='&copy; OpenStreetMap contributors'
                                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                            />
                            <Marker position={position}>
                                <Popup>{profile.address || `${profile.city_name}`}</Popup>
                            </Marker>
                        </MapContainer>
                    </div>

                    <div
                        className="position-absolute bottom-0 start-50 translate-middle-x w-100 d-flex justify-content-center align-items-center"
                        style={{
                            zIndex: 1000,
                            transform: 'translateX(-50%)',
                            pointerEvents: 'auto',
                            backgroundColor: 'rgba(255, 255, 255, 0.7)',
                        }}
                    >
                        <Button
                            color="link"
                            href={`https://www.google.com/maps/search/?api=1&query=${position[0]},${position[1]}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="shadow-none text-primary fw-bolder d-flex justify-content-center align-items-center"
                            style={{ pointerEvents: 'auto' }}
                            title={t("Click to open in Google Maps")}
                        >
                            <MapPin size={18} className="me-1" />
                            {profile.city_name} - {profile.address} {t('Click to open')}
                        </Button>
                    </div>
                </CardBody>

            </Card>
        </div>

    );
};

export default Map;
