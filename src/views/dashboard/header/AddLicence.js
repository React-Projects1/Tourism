import React, { useState, useEffect } from 'react'
import {
    Button, Input, Modal, ModalHeader, ModalBody,
    ModalFooter, Form, FormGroup, Spinner
} from 'reactstrap'
import { PlusCircle } from 'react-feather'
import { useStoreAddLicenseMutation } from '../../../redux/rtkQuery/dashboard'
import SuccessAlert from '../../components/handleStatusCode/success'
import ErrorAlert from '../../components/handleStatusCode/error'
import { useTranslation } from 'react-i18next'

const AddLicence = ({ isOpen, toggle, triggerText = "Add a Licence" }) => {
    const { t } = useTranslation ()
    const [file, setFile] = useState(null);

    const [storeAddLicense, { data, isLoading, status, error }] = useStoreAddLicenseMutation();

    const handleFileChange = (e) => setFile(e.target.files[0]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!file) return alert('Please select a file!');

        const formData = new FormData();
        formData.append('license', file);

        try {
            await storeAddLicense(formData).unwrap();
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        if (status === 'fulfilled' && data) {
            SuccessAlert({
                title: 'Success',
                body: data?.message || 'Licence added successfully!',
                position: 'top-left'
            });
            toggle();
        }

        if (status === 'rejected' && error) {
            ErrorAlert({
                title: 'Error',
                body: error?.data?.message || 'Something went wrong',
                button: 'Done'
            });
        }
    }, [status, error]);

    return (
        <Modal isOpen={isOpen} toggle={toggle} >
            <ModalHeader toggle={toggle}>Add Licence</ModalHeader>
            <Form onSubmit={handleSubmit}>
                <ModalBody>
                    <Input type="file" accept=".jpg,.png,.pdf" onChange={handleFileChange} />
                </ModalBody>
                <ModalFooter className="d-flex justify-content-end gap-1">
                    <Button type="submit" color="primary" className="position-relative" disabled={isLoading}>

                        {isLoading && <Spinner color="white" size="sm" type="grow" className="position-absolute top-50 start-50 translate-middle" />}

                        <span className={isLoading ? 'invisible' : ''}>{t('Submit')}</span>
                    </Button>

                    <Button color="secondary" onClick={toggle}>Cancel</Button>
                </ModalFooter>
            </Form>
        </Modal>
    );
};

export default AddLicence
