import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Label, Input, Button, Spinner } from 'reactstrap';

// ** Custom Components
import Sidebar from '@components/sidebar';
import SuccessAlert from '../../../components/handleStatusCode/success';
import ErrorAlert from '../../../components/handleStatusCode/error';

// ** Redux RTK Query
import { useStoreFaqMutation, useUpdateFaqMutation } from '../../../../redux/rtkQuery/statics-pages/faq';
import { Fragment } from 'react';

const SidebarFAQ = ({ open, toggleSidebar, title, showLoading, setHasChanged, mode = 'create', defaultValues = {} }) => {

  const { t, i18n } = useTranslation(['global', 'FAQ']);

  // ** Form State
  const [form, setForm] = useState({
    "question[ar]": '',
    "question[en]": '',
    "question[fr]": '',
    "answer[ar]": '',
    "answer[en]": '',
    "answer[fr]": '',
    is_draft: 0
  });

  // ** RTK Mutations
  const [store, { isLoading: storeLoading, data: storeData, status: storeStatus, error: storeError }] = useStoreFaqMutation();
  const [update, { isLoading: updating, data: updateData, status: updateStatus, error: updateError }] = useUpdateFaqMutation();

  // ** Fill form when editing
  useEffect(() => {
    if (mode === 'edit' && defaultValues) {
      setForm({
        "question[ar]": defaultValues?.question_ar || '',
        "question[en]": defaultValues?.question_en || '',
        "question[fr]": defaultValues?.question_fr || '',
        "answer[ar]": defaultValues?.answer_ar || '',
        "answer[en]": defaultValues?.answer_en || '',
        "answer[fr]": defaultValues?.answer_fr || '',
        is_draft: defaultValues?.is_draft ?? 0
      });
    } else if (mode === 'create') {
      setForm({
        "question[ar]": '',
        "question[en]": '',
        "question[fr]": '',
        "answer[ar]": '',
        "answer[en]": '',
        "answer[fr]": '',
        is_draft: 0
      });
    }
  }, [mode, defaultValues]);

  // ** Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  // ** Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new URLSearchParams();
    Object.entries(form).forEach(([key, value]) => formData.append(key, value));

    try {
      if (mode === 'edit') {
        await update({ id: defaultValues?.id, body: formData }).unwrap();
      } else {
        await store({ body: formData }).unwrap();
      }
    } catch (err) {
      console.error("Error submitting form:", err);
    }
  };

  // ** Handle alerts for create
  useEffect(() => {
    if (storeStatus === 'fulfilled' && storeData) {
      SuccessAlert({
        title: t('Success'),
        body: storeData?.message,
        position: 'top-left'
      });
      setHasChanged(true);
      setTimeout(() => setHasChanged(false), 500);
      toggleSidebar();

      setForm({
        "question[ar]": '',
        "question[en]": '',
        "question[fr]": '',
        "answer[ar]": '',
        "answer[en]": '',
        "answer[fr]": '',
        is_draft: 0
      });
    }

    if (storeStatus === 'rejected') {
      ErrorAlert({
        title: t('Failed'),
        body: storeError?.data?.message || t('Something went wrong'),
        button: t('Done')
      });
    }
  }, [storeStatus]);

  // ** Handle alerts for update
  useEffect(() => {
    if (updateStatus === 'fulfilled' && updateData) {
      SuccessAlert({
        title: t('Success'),
        body: updateData?.message || t('Updated successfully'),
        position: 'top-left'
      });
      setHasChanged(true);
      setTimeout(() => setHasChanged(false), 500);
      toggleSidebar();
    }

    if (updateStatus === 'rejected') {
      ErrorAlert({
        title: t('Failed'),
        body: updateError?.data?.message || t('Something went wrong'),
        button: t('Done')
      });
    }
  }, [updateStatus]);


  return (
    <Sidebar
      size='lg'
      open={open}
      title={t(title)}
      headerClassName='mb-1'
      contentClassName='pt-0'
      toggleSidebar={toggleSidebar}
    >
      {showLoading && mode === 'edit' ? (
        <div className='d-flex align-items-center justify-content-center' style={{ minHeight: '500px' }}>
          <Spinner color='primary' size='lg' type='grow' />
        </div>

      ) : (
        <Fragment>
          {/* Questions */}
          {
            ["ar", "en", "fr"].map(lang => (
              <div className='mb-1' key={`q-${lang}`}>
                <Label className='form-label' for={`question_${lang}`}>
                  {t(`${lang.toUpperCase()} Question`, { ns: 'FAQ' })}
                </Label>
                <Input
                  id={`question_${lang}`}
                  name={`question[${lang}]`}
                  value={form[`question[${lang}]`]}
                  onChange={handleChange}
                  placeholder={t('Enter')}
                />
              </div>
            ))
          }

          {/* Answers */}
          {["ar", "en", "fr"].map(lang => (
            <div className='mb-1' key={`a-${lang}`}>
              <Label className='form-label' for={`answer_${lang}`}>
                {t(`${lang.toUpperCase()} Answer`, { ns: 'FAQ' })}
              </Label>
              <Input
                id={`answer_${lang}`}
                name={`answer[${lang}]`}
                type='textarea'
                rows={3}
                value={form[`answer[${lang}]`]}
                onChange={handleChange}
                placeholder={t('Enter')}
              />
            </div>
          ))}

          {/* Buttons */}
          <Button type='submit' color='primary' className='me-1 position-relative' onClick={handleSubmit} disabled={storeLoading || updating}>
            {(storeLoading || updating) && (
              <Spinner
                color='white'
                size='sm'
                type='grow'
                className='position-absolute top-50 start-50 translate-middle'
              />
            )}
            <span className={(storeLoading || updating) ? 'invisible' : ''}>{t('Submit')}</span>
          </Button>
          <Button type='reset' color='secondary' outline onClick={toggleSidebar}>
            {t('Cancel')}
          </Button>
        </Fragment>
      )}

    </Sidebar>
  );
};

export default SidebarFAQ;
