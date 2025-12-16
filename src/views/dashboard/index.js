import React, { Fragment, useEffect, useRef, useState } from "react";
import {
  Row, Col, Dropdown, DropdownToggle, DropdownMenu, DropdownItem
} from "reactstrap";
import Breadcrumbs from '@components/breadcrumbs';
import ProfileHeader from "./header/ProfileHeader";
import Tabs from "./tabs/Tabs";
import { Settings } from "react-feather";
import PagesSpinner from "../../@core/components/spinner/Fallback-spinner";
import EmptyComponent from "../components/empty";
import { useTranslation } from "react-i18next";
import { useGetServiceProviderQuery, useHideServiceProviderMutation } from "../../redux/rtkQuery/dashboard";
import EditWorkTime from "./header/EditWorkTime";
import AddLicence from "./header/AddLicence";
import HideModal from "../components/MyModal/HideModal";
import EditInfo from "./header/EditInfo";
import { useDispatch } from "react-redux";
import { dashboardSlice } from "../../redux/rtkQuery/dashboard";

// ** Styles
import '@styles/react/pages/page-profile.scss'

const EcommerceDashboard = () => {
  const { t, i18n } = useTranslation(['global', 'myStoreProfile']);
  const dispatch = useDispatch();
  const firstRender = useRef(true);

  const userData = JSON.parse(localStorage.getItem("userData"))
  const serviceProviderId = userData?.service_provider_id

  // Dropdown
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const toggleDropdown = () => setDropdownOpen(prev => !prev);

  // Modals
  const [workTimeModalOpen, setWorkTimeModalOpen] = useState(false);
  const toggleWorkTimeModal = () => setWorkTimeModalOpen(prev => !prev);

  const [licenseModalOpen, setLicenseModalOpen] = useState(false);
  const toggleLicenseModal = () => setLicenseModalOpen(prev => !prev);

  const [editInfoModalOpen, setEditInfoModalOpen] = useState(false);
  const toggleEditInfoModal = () => setEditInfoModalOpen(prev => !prev);

  const [hideServiceProvider, hideState] = useHideServiceProviderMutation();
  const [hideModalOpen, setHideModalOpen] = useState(false);
  const [hide, setHide] = useState(null);

  const toggleHideModal = (account = null) => {
    setHide(account);
    setHideModalOpen(!hideModalOpen);
  };

  const { data, isLoading, isError } = useGetServiceProviderQuery();
  const profile = data?.data;

  useEffect(() => {
    if (!firstRender.current) {
      dispatch(dashboardSlice.util.invalidateTags(['ServiceProvider']));
    } else {
      firstRender.current = false;
    }
  }, [i18n.language, dispatch]);


  return (
    <Fragment>
      {isLoading ? (
        <PagesSpinner />
      ) : isError || !profile || profile.length === 0 ? (
        <EmptyComponent
          type={isError ? 'error' : 'empty'}
          title={isError ? t('Error') : t('No Data')}
          body={isError ? t('Something went wrong while fetching Data') : t('No Data')}
        />
      ) : (
        <>
          <div className="d-flex justify-content-between align-items-center w-100">
            <div className="flex-grow-1">
              <Breadcrumbs
                title={t("My Store Profile", { ns: 'myStoreProfile' })}
                data={[{ title: t('My Store Profile', { ns: 'myStoreProfile' }) }]}
                className="w-100 bg-black"
              />
            </div>

            <Dropdown isOpen={dropdownOpen} toggle={toggleDropdown}>
              <DropdownToggle tag="span" style={{ cursor: 'pointer' }}>
                <Settings size={20} className="ms-2 mb-2" />
              </DropdownToggle>
              <DropdownMenu end>
                <DropdownItem className='w-100' onClick={toggleWorkTimeModal}>
                  {t('Edit working hours', { ns: 'myStoreProfile' })}
                </DropdownItem>

                <DropdownItem className='w-100' onClick={toggleEditInfoModal}>
                  {t('Edit account info', { ns: 'myStoreProfile' })}
                </DropdownItem>

                {!profile?.licence_url && (
                  <DropdownItem className='w-100' onClick={toggleLicenseModal}>
                    {t('Add a licence', { ns: 'myStoreProfile' })}
                  </DropdownItem>
                )}

                <DropdownItem
                  className='w-100'
                  onClick={() => toggleHideModal(profile)}
                >
                  {t('Hide account', { ns: 'myStoreProfile' })}
                </DropdownItem>

              </DropdownMenu>
            </Dropdown>
          </div>

          <div id='user-profile'>
            <Row>
              <Col sm='12'>
                <ProfileHeader profile={profile} />
              </Col>
            </Row>

            <section id='profile-info'>
              <Row>
                <Col sm='12'>
                  <Tabs profile={profile} serviceProviderId={serviceProviderId} />
                </Col>
              </Row>
            </section>
          </div>

          <EditWorkTime profile={profile} isOpen={workTimeModalOpen} toggle={toggleWorkTimeModal} />
          <AddLicence isOpen={licenseModalOpen} toggle={toggleLicenseModal} />
          <EditInfo profile={profile} isOpen={editInfoModalOpen} toggle={toggleEditInfoModal} />

          <HideModal
            modalOpen={hideModalOpen}
            toggleModal={toggleHideModal}
            item={hide}
            onHide={hideServiceProvider}
            {...hideState}
            entityName={t("Service Provider")}
          />
        </>
      )}
    </Fragment>
  );
};

export default EcommerceDashboard;
