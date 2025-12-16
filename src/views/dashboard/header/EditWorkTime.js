import React, { useState, useEffect } from "react";
import { Button, Row, Col, FormText, Accordion, AccordionItem, AccordionHeader, AccordionBody, Modal, ModalHeader, ModalBody, Spinner } from "reactstrap";
import Flatpickr from "react-flatpickr";
import "flatpickr/dist/themes/material_blue.css";
import { useUpdateWorkTimeMutation } from "../../../redux/rtkQuery/dashboard";
import { Clock, Plus, Trash2 } from "react-feather";
import { useTranslation } from "react-i18next";
import SuccessAlert from '../../components/handleStatusCode/success';
import ErrorAlert from '../../components/handleStatusCode/error';
// ** Custom Hooks
import { useSkin } from '@hooks/useSkin'

const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const EditWorkTime = ({ profile, isOpen, toggle }) => {
  const { t, i18n } = useTranslation(['global', 'myStoreProfile']);
  const { skin } = useSkin()

  const [workingHours, setWorkingHours] = useState(profile?.working_hours || {});
  const [updateWorkTime, { isLoading, isSuccess, isError, error, data }] = useUpdateWorkTimeMutation();
  const [errors, setErrors] = useState({});
  const [openDay, setOpenDay] = useState(null);

  const toggleDay = (day) => setOpenDay(openDay === day ? null : day);

  const handleChange = (day, index, field, value) => {
    setWorkingHours(prev => {
      const newHours = {
        ...prev,
        [day]: prev[day].map((slot, i) => i === index ? { ...slot, [field]: value } : slot)
      };
      validateSlot(day, index, newHours[day][index]);
      return newHours;
    });
  };

  const validateSlot = (day, index, slot) => {
    setErrors(prev => {
      const newErrors = { ...prev };
      if (!slot.from || !slot.to || slot.from <= slot.to) {
        if (newErrors[day]) newErrors[day][index] = false;
      } else {
        if (!newErrors[day]) newErrors[day] = [];
        newErrors[day][index] = true;
      }
      return newErrors;
    });
  };

  const addTimeSlot = (day) => {
    setWorkingHours(prev => {
      const newDaySlots = prev[day] ? [...prev[day], { from: "", to: "" }] : [{ from: "", to: "" }];
      setErrors(prevErr => ({ ...prevErr, [day]: [...(prevErr[day] || []), false] }));
      return { ...prev, [day]: newDaySlots };
    });
  };

  const removeTimeSlot = (day, index) => {
    setWorkingHours(prev => ({
      ...prev,
      [day]: prev[day] ? prev[day].filter((_, i) => i !== index) : []
    }));
    setErrors(prev => ({
      ...prev,
      [day]: prev[day] ? prev[day].filter((_, i) => i !== index) : []
    }));
  };

  const handleSubmit = async () => {
    const hasError = Object.values(errors).some(dayErrors => dayErrors?.some(e => e));
    if (hasError) return alert(t("Please fix time errors before saving."));

    try {
      await updateWorkTime({ formData: { working_hours: workingHours } }).unwrap();
    } catch (err) {
      console.error("Error updating work time:", err);
    }
  };

  useEffect(() => {
    if (isSuccess && data) {
      SuccessAlert({
        title: t('Success'),
        body: data?.message || t('Working hours updated successfully!', { ns: 'myStoreProfile' }),
        position: 'top-left'
      });
      toggle();
    }

    if (isError && error) {
      ErrorAlert({
        title: t('Error'),
        body: error?.data?.message || t('Something went wrong'),
        button: t('Done')
      });
    }
  }, [isSuccess, isError, error]);

  return (
    <>
      <Modal isOpen={isOpen} toggle={toggle} size="lg" centered>
        <ModalHeader toggle={toggle}>{t("Edit Working Hours", { ns: 'myStoreProfile' })}</ModalHeader>
        <ModalBody>
          <Accordion open={openDay} toggle={toggleDay}>
            {daysOfWeek.map(day => (
              <AccordionItem key={day}>
                <AccordionHeader targetId={day}>{t(day)}</AccordionHeader>
                <AccordionBody accordionId={day}>
                  {(workingHours[day] && workingHours[day].length > 0) ? (
                    workingHours[day].map((slot, index) => {
                      const hasError = errors[day]?.[index];
                      return (
                        <div key={index} className="mb-1">
                          <Row className="align-items-center g-1">
                            <Col>
                              <div className="d-flex align-items-center">
                                <span className="me-1 text-muted"><Clock size={16} /></span>
                                <Flatpickr
                                  className={`form-control form-control-sm ${hasError ? "is-invalid" : ""}`}
                                  value={slot.from}
                                  placeholder="00:00"
                                  options={{ enableTime: true, noCalendar: true, dateFormat: "H:i", time_24hr: true }}
                                  onChange={(date) =>
                                    handleChange(day, index, "from", date[0]?.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false }))
                                  }
                                />
                              </div>
                            </Col>
                            <Col>
                              <Flatpickr
                                className={`form-control form-control-sm ${hasError ? "is-invalid" : ""}`}
                                value={slot.to}
                                placeholder="00:00"
                                options={{ enableTime: true, noCalendar: true, dateFormat: "H:i", time_24hr: true }}
                                onChange={(date) =>
                                  handleChange(day, index, "to", date[0]?.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false }))
                                }
                              />
                            </Col>
                            <Col xs="auto">
                              <Button color='light' size="sm"  style={{ 
                                backgroundColor: skin === "dark" ? '#161d31' : '' ,
                                border : '0px' }} onClick={() => removeTimeSlot(day, index)}>
                                <Trash2 size={14} className="text-danger" />
                              </Button>
                            </Col>
                          </Row>
                          {hasError && <FormText color="danger">{t("Start time cannot be after end time.", { ns: 'myStoreProfile' })}</FormText>}
                        </div>
                      )
                    })
                  ) : (
                   <div className="text-center py-2 px-3" style={{ borderRadius: "10px", border: "1px dashed #d1d5db", backgroundColor:skin == 'light' ? '#f9fafb': ''}}>
                      <strong className="text-dark" style={{ fontSize: "15px" }}>{t("No working hours added yet", { ns: 'myStoreProfile' })}</strong>
                      <div className="small mt-1" >
                        {t("Click")} <span className="fw-bold text-primary">{t("Add New", { ns: 'myStoreProfile' })}</span> {t("to insert a time slot", { ns: 'myStoreProfile' })}
                      </div>
                    </div>
                  )}
                  <Button className="d-flex align-items-center mt-2" style={{ backgroundColor: "#6366f1", border: "none" }} size="sm" color='primary' onClick={() => addTimeSlot(day)}>
                    <Plus size={14} /><span style={i18n.language == 'en' ? { marginLeft: "4px" } : { marginRight: "4px" }}>{t("Add New", { ns: 'myStoreProfile' })}</span>
                  </Button>
                </AccordionBody>
              </AccordionItem>
            ))}
          </Accordion>

          <div className="text-end mt-1">
            <Button color="secondary" className="me-2" onClick={toggle}>{t("Cancel")}</Button>
            <Button type="submit" color="primary" className="position-relative" onClick={handleSubmit} disabled={isLoading}>

              {isLoading && <Spinner color="white" size="sm" type="grow" className="position-absolute top-50 start-50 translate-middle" />}

              <span className={isLoading ? 'invisible' : ''}>{t('Submit')}</span>
            </Button>
          </div>
        </ModalBody>
      </Modal>
    </>
  );
};

export default EditWorkTime;
