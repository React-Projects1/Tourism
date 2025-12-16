import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Modal, ModalBody, Table, Button, Input, Spinner } from 'reactstrap';

// ** Alerts
import SuccessAlert from '../../components/handleStatusCode/success';

// ** RTK Methods
import {
    useActiveSessionMutation,
    useDeleteSessionMutation,
    useLogoutAllMutation
} from '../../../redux/rtkQuery/admin';
import ErrorAlert from '../../components/handleStatusCode/error';

const LoginHistoryModal = ({ show, setShow }) => {
    const { t, i18n } = useTranslation(['global', 'profile'])
    const [selectedSessionIds, setSelectedSessionIds] = useState([]);

    const [fetchActiveSessions, { data: activeData, isLoading: fetchSessionsLoading }] = useActiveSessionMutation();

    const [deleteSession, { data: deleteSessionResponse,
        isLoading: deleteSessionLoading,
        status: deleteSessionStatus,
        error: deleteSessionError }] = useDeleteSessionMutation();

    const [logoutAll, { data: logoutAllResponse,
        isLoading: logoutAllLoading,
        status: logoutAllStatus,
        error: logoutAllError }] = useLogoutAllMutation();

    // ** Fetch sessions when modal opens
    useEffect(() => {
        if (show) {
            fetchActiveSessions();
            setSelectedSessionIds([]);
        }
    }, [show]);

    // ** Handle alerts for logout selected
    useEffect(() => {
        if (deleteSessionStatus === 'fulfilled' && deleteSessionResponse) {
            SuccessAlert({
                title: deleteSessionResponse?.message || t("Logout Successful", { ns: 'profile' }),
                body: t("Selected sessions have been logged out", { ns: 'profile' }),
                position: 'top-left'
            });
            fetchActiveSessions();
            setSelectedSessionIds([]);
        }

        if (deleteSessionStatus === 'rejected') {
            ErrorAlert({
                title: t("Logout Failed", { ns: 'profile' }),
                body: deleteSessionError?.data?.message || t("Something went wrong"),
                button: t("Done")
            });
        }
    }, [deleteSessionStatus]);

    // ** Handle alerts for logout all
    useEffect(() => {
        if (logoutAllStatus === 'fulfilled' && logoutAllResponse) {
            SuccessAlert({
                title: t("Logout Successful", { ns: 'profile' }),
                body: logoutAllResponse?.message || t("All sessions have been logged out", { ns: 'profile' }),
                position: 'top-left'
            });
            fetchActiveSessions();
            setSelectedSessionIds([]);
        }

        if (logoutAllStatus === 'rejected') {
            ErrorAlert({
                title: t("Logout Failed", { ns: 'profile' }),
                body: logoutAllError?.data?.message || t("Something went wrong"),
                button: t("Done")
            });
        }
    }, [logoutAllStatus]);

    const handleRowSelect = (sessionId) => {
        setSelectedSessionIds((prev) =>
            prev.includes(sessionId)
                ? prev.filter((id) => id !== sessionId)
                : [...prev, sessionId]
        );
    };

    const handleLogoutById = async () => {
        await deleteSession(selectedSessionIds);
    };

    const handleLogoutAll = async () => {
        await logoutAll();
    };

    return (
        <Modal isOpen={show} centered className="modal-lg" toggle={() => setShow(false)}>
            <div className="p-4 text-center">
                <h1
                    style={{
                        width: '100%',
                        borderRadius: '5px',
                        padding: '10px',
                        borderRight: '10px solid #268457',
                        borderLeft: '10px solid #268457'
                    }}
                >
                    {t('Active Sessions', { ns: 'profile' })}
                </h1>

                <ModalBody className='px-0'>
                    <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
                        <Table responsive>
                            <thead>
                                <tr>
                                    <th></th>
                                    <th>{t('Device', { ns: 'profile' })}</th>
                                    <th>{t('Location', { ns: 'profile' })}</th>
                                    <th>{t('Country code', { ns: 'profile' })}</th>
                                    <th>{t('Recent Activity', { ns: 'profile' })}</th>
                                </tr>
                            </thead>
                            <tbody>
                                {fetchSessionsLoading && (
                                    <tr>
                                        <td colSpan="5" className='py-2'><Spinner color='primary' size='lg' type='grow' /></td>
                                    </tr>
                                )}
                                {activeData?.data?.map((item, index) => {
                                    const sessionId = item.id;
                                    const isSelected = selectedSessionIds.includes(sessionId);
                                    return (
                                        <tr key={index} className={isSelected ? 'table-active' : ''}>
                                            <td>
                                                <Input
                                                    type="checkbox"
                                                    checked={isSelected}
                                                    onChange={() => handleRowSelect(sessionId)}
                                                />
                                            </td>
                                            <td>{item.device}</td>
                                            <td>{item.location}</td>
                                            <td>{item.country_code}</td>
                                            <td>{item.created_at}</td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </Table>
                    </div>
                </ModalBody>

                <div className="d-flex justify-content-end gap-1">
                    {selectedSessionIds.length === 0 ? (
                        <Button
                            type='submit'
                            className='me-1 px-2 position-relative'
                            color='primary'
                            onClick={handleLogoutAll}
                            disabled={logoutAllLoading}
                        >
                            {logoutAllLoading && (
                                <Spinner
                                    color='white'
                                    size='sm'
                                    type='grow'
                                    className='position-absolute top-50 start-50 translate-middle'
                                />
                            )}
                            <span className={logoutAllLoading ? 'invisible' : ''}>
                                {t('Logout All Sessions', { ns: 'profile' })}
                            </span>
                        </Button>

                    ) : (
                        <Button
                            type='submit'
                            className='me-1 px-2 position-relative'
                            color='primary'
                            onClick={handleLogoutById}
                            disabled={deleteSessionLoading}
                        >
                            {deleteSessionLoading && (
                                <Spinner
                                    color='white'
                                    size='sm'
                                    type='grow'
                                    className='position-absolute top-50 start-50 translate-middle'
                                />
                            )}
                            <span className={deleteSessionLoading ? 'invisible' : ''}>
                                {t('Logout Selected', { ns: 'profile' })}
                            </span>
                        </Button>
                    )}
                    <Button color="secondary" outline onClick={() => setShow(false)}>
                        {t('Cancel')}
                    </Button>
                </div>

            </div>
        </Modal>
    );
};

export default LoginHistoryModal;
