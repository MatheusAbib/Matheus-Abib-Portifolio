import SocialLinks from './shared/SocialLinks';
import SectionLabel from './shared/SectionLabel';
import { createPortal } from 'react-dom';
import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { useSectionNavigation } from '../hooks/useSectionNavigation';

const initialFormData = {
  name: '',
  email: '',
  subject: '',
  message: ''
};

const initialFieldErrors = {
  name: '',
  email: '',
  subject: '',
  message: ''
};

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ContactForm = () => {
  const { t, language } = useTranslation();
  const en=language==='en';
  const [formOpen, setFormOpen] = useState(false);
  const toggleRef = useRef(null);
  const scrollToSection = useSectionNavigation();

  const toggleForm = () => {
    setFormOpen(!formOpen);
    if (window.matchMedia('(max-width: 960px)').matches) {
      scrollToSection(formOpen ? 'contact-toggle' : 'contact-form-panel');
    }
  };

  const closeForm = () => {
    setFormOpen(false);
    toggleRef.current?.focus({ preventScroll: true });
    if (window.matchMedia('(max-width: 960px)').matches) {
      scrollToSection('contact-toggle');
    }
  };

  const [formData, setFormData] = useState(initialFormData);
  const [fieldErrors, setFieldErrors] = useState(initialFieldErrors);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [responseMessage, setResponseMessage] = useState('');
  const [responseType, setResponseType] = useState('');
  const [showNotification, setShowNotification] = useState(false);

  const notificationTimeoutRef = useRef(null);

  const requiredFields = ['name', 'email', 'subject', 'message'];

  const validateField = (name, value) => {
    const normalizedValue = String(value || '').trim();

    switch (name) {
      case 'name':
        return normalizedValue ? '' : 'form_required_name';

      case 'email':
        if (!normalizedValue) {
          return 'form_required_email';
        }

        return emailRegex.test(normalizedValue)
          ? ''
          : 'form_invalid_email';

      case 'subject':
        return normalizedValue ? '' : 'form_required_subject';

      case 'message':
        return normalizedValue ? '' : 'form_required_message';

      default:
        return '';
    }
  };

  const isFormValid = requiredFields.every(
    (field) => !validateField(field, formData[field])
  );

  const clearResponse = () => {
    setResponseMessage('');
    setResponseType('');
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));

    setFieldErrors((previous) => ({
      ...previous,
      [name]: previous[name] ? validateField(name, value) : ''
    }));

    if (responseMessage) {
      clearResponse();
    }
  };

  const handleBlur = (event) => {
    const { name, value } = event.target;

    setFieldErrors((previous) => ({
      ...previous,
      [name]: validateField(name, value)
    }));
  };

  const validateForm = () => {
    const errors = { ...initialFieldErrors };

    requiredFields.forEach((field) => {
      errors[field] = validateField(field, formData[field]);
    });

    setFieldErrors(errors);

    return requiredFields.every((field) => !errors[field]);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (isSubmitting) {
      return;
    }

    if (!validateForm()) {
      setResponseMessage('form_invalid');
      setResponseType('error');
      return;
    }

    setIsSubmitting(true);
    clearResponse();

    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: new URLSearchParams({
          'form-name': 'contact',
          ...formData
        }).toString()
      });

      if (!response.ok) {
        throw new Error('Erro ao enviar formulário');
      }

      setResponseMessage('form_success');
      setResponseType('success');
      setFormData({ ...initialFormData });
      setFieldErrors({ ...initialFieldErrors });
    } catch (error) {
      setResponseMessage(
        'form_error'
      );
      setResponseType('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText('matheus.abib.ma@gmail.com');

      setShowNotification(true);

      if (notificationTimeoutRef.current) {
        clearTimeout(notificationTimeoutRef.current);
      }

      notificationTimeoutRef.current = setTimeout(() => {
        setShowNotification(false);
      }, 5000);
    } catch (error) {
      console.error('Clipboard unavailable', error);
    }
  };

  useEffect(() => {
    return () => {
      if (notificationTimeoutRef.current) {
        clearTimeout(notificationTimeoutRef.current);
      }
    };
  }, []);

  const renderFieldError = (field) => {
    if (!fieldErrors[field]) {
      return null;
    }

    return (
      <span
        id={`contact-${field}-error`}
        className="field-error"
        role="alert"
      >
        <i
          className="bi bi-exclamation-circle"
          aria-hidden="true"
        ></i>

        {t(fieldErrors[field])}
      </span>
    );
  };

  const overlay = showNotification && (
    <div
      className="portfolio-email-toast show"
      role="status"
      aria-live="polite"
    >
      <i
        className="bi bi-check-circle-fill"
        aria-hidden="true"
      ></i>

      <span data-translate="email_copied">
        {t('email_copied')}
      </span>
    </div>
  );

  return (
    <section id="form-section" className="sheet contact-section" aria-labelledby="invitation">
    <SectionLabel sectionId="form-section"/>
      <div className={`ed-wrap contact-layout${formOpen ? ' is-open' : ''}`}>
        <div className="contact-copy">
          <h2 id="invitation" className="section-title">{en?'Let’s ':'Vamos '}<em>{en?'talk.':'conversar?'}</em></h2>
          <p>{en?'Hiring a developer, building a project together or looking to talk through an idea? Tell me what you have in mind.':'Quer me contratar, desenvolver um projeto comigo ou conversar sobre uma ideia? Me conte o que você tem em mente.'}</p>
          <div className="mail-line">
            <button type="button" className="mail-address"
              onClick={copyEmail}
              data-social-tooltip={en?'Copy Gmail':'Copiar Gmail'}
              aria-label={t('contact_copy_email')}>
              <span>matheus.abib.ma@gmail.com</span>
              <i className="bi bi-copy" aria-hidden="true"/>
            </button>
          </div>
          <SocialLinks className="contact-socials" />
          <button ref={toggleRef} id="contact-toggle" type="button" className="ed-button"
            aria-expanded={formOpen} aria-controls="contact-form-panel" onClick={toggleForm}>
            {formOpen ? (en?'Hide form':'Recolher formulário') : (en?'Send a message':'Enviar mensagem')}
            <i className={`bi ${formOpen ? 'bi-x-lg' : 'bi-arrow-up-right'}`} aria-hidden="true" />
          </button>
        </div>
        <div id="contact-form-panel" className="contact-reveal" hidden={!formOpen}>
          <section className="contact-message-card" aria-labelledby="message-heading">
            <div className="contact-message-heading">
              <div>
                <span className="mail-stamp"><i className="bi bi-envelope-paper" aria-hidden="true"/>Matheus Abib</span>
                <h3 id="message-heading">{en?'Write to me':'Me mande uma mensagem'}</h3>
              </div>
              <button type="button" className="contact-message-close" aria-label={en?'Close form':'Fechar formulário'} onClick={closeForm}>
                <i className="bi bi-x-lg" aria-hidden="true" />
              </button>
            </div>
            <p className="mail-hint">{en?'Tell me about the role or project and where I can reach you.':'Conte um pouco sobre a vaga ou o projeto e deixe um e-mail para eu responder.'}</p>
            <form
              id="emailForm"
              className="contact-form"
              name="contact"
              method="POST"
              onSubmit={handleSubmit}
              data-netlify="true"
              netlify-honeypot="bot-field"
              noValidate
            >
              <input
                type="hidden"
                name="form-name"
                value="contact"
              />

              <p className="d-none">
                <label>
                  {t('form_honeypot')}
                  <input name="bot-field" />
                </label>
              </p>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="contact-name">
                    <span data-translate="form_name">
                      {t('form_name')}
                    </span>

                    <span className="required">*</span>
                  </label>

                  <div className="input-wrapper">
                    <i
                      className="input-icon bi bi-person"
                      aria-hidden="true"
                    ></i>

                    <input
                      type="text"
                      id="contact-name"
                      name="name"
                      className={`form-input ${fieldErrors.name ? 'error' : ''}`}
                      value={formData.name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder={t('form_placeholder_name')}
                      autoComplete="name"
                      aria-invalid={Boolean(fieldErrors.name)}
                      aria-describedby={
                        fieldErrors.name ? 'contact-name-error' : undefined
                      }
                      required
                    />
                  </div>

                  {renderFieldError('name')}
                </div>

                <div className="form-group">
                  <label htmlFor="contact-email">
                    <span data-translate="form_email">
                      {t('form_email')}
                    </span>

                    <span className="required">*</span>
                  </label>

                  <div className="input-wrapper">
                    <i
                      className="input-icon bi bi-envelope"
                      aria-hidden="true"
                    ></i>

                    <input
                      type="email"
                      id="contact-email"
                      name="email"
                      className={`form-input ${fieldErrors.email ? 'error' : ''}`}
                      value={formData.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder={t('form_placeholder_email')}
                      autoComplete="email"
                      aria-invalid={Boolean(fieldErrors.email)}
                      aria-describedby={
                        fieldErrors.email ? 'contact-email-error' : undefined
                      }
                      required
                    />
                  </div>

                  {renderFieldError('email')}
                </div>
              </div>

              <div className="form-group full-width">
                <label htmlFor="contact-subject">
                  <span data-translate="form_subject">
                    {t('form_subject')}
                  </span>

                  <span className="required">*</span>
                </label>

                <div className="input-wrapper">
                  <i
                    className="input-icon bi bi-tag"
                    aria-hidden="true"
                  ></i>

                  <input
                    type="text"
                    id="contact-subject"
                    name="subject"
                    className={`form-input ${fieldErrors.subject ? 'error' : ''}`}
                    value={formData.subject}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder={t('form_placeholder_subject')}
                    aria-invalid={Boolean(fieldErrors.subject)}
                    aria-describedby={
                      fieldErrors.subject ? 'contact-subject-error' : undefined
                    }
                    required
                  />
                </div>

                {renderFieldError('subject')}
              </div>


              <div className="form-group full-width">
                <label htmlFor="contact-message">
                  <span data-translate="form_message">
                    {t('form_message')}
                  </span>

                  <span className="required">*</span>
                </label>

                <div className="input-wrapper">
                  <i
                    className="input-icon bi bi-chat-left-text"
                    aria-hidden="true"
                  ></i>

                  <textarea
                    id="contact-message"
                    name="message"
                    className={`form-input ${fieldErrors.message ? 'error' : ''}`}
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder={t('form_placeholder_message')}
                    aria-invalid={Boolean(fieldErrors.message)}
                    aria-describedby={
                      fieldErrors.message ? 'contact-message-error' : undefined
                    }
                    required
                  ></textarea>
                </div>

                {renderFieldError('message')}
              </div>

              <button
                type="submit"
                className={`submit-btn ${isSubmitting ? 'loading' : ''}`}
                disabled={isSubmitting || !isFormValid}
              >
                {isSubmitting ? (
                  <>
                    <span
                      className="spinner"
                      aria-hidden="true"
                    ></span>

                    <span data-translate="form_loading">
                      {t('form_loading')}
                    </span>
                  </>
                ) : (
                  <>
                    <span data-translate="form_submit">
                      {t('form_submit')}
                    </span>

                    <i
                      className="bi bi-send"
                      aria-hidden="true"
                    ></i>
                  </>
                )}
              </button>

              {responseMessage && (
                <div
                  className={`form-response ${responseType}`}
                  role={responseType === 'error' ? 'alert' : 'status'}
                  aria-live={responseType === 'error' ? 'assertive' : 'polite'}
                >
                  <span className="form-response-icon">
                    <i
                      className={
                        responseType === 'success'
                          ? 'bi bi-check-circle'
                          : 'bi bi-exclamation-circle'
                      }
                      aria-hidden="true"
                    ></i>
                  </span>

                  <span className="form-response-text">
                    {t(responseMessage)}
                  </span>
                </div>
              )}
            </form>
          </section>
        </div>
      </div>
      {overlay && createPortal(overlay,document.body)}
    </section>
  );
};

export default ContactForm;

