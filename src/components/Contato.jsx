import SectionLabel from '../services/SectionLabel';
import { createPortal } from 'react-dom';
import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from '../hooks/useTranslation';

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
  const modal=useRef(null);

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

  const contactLinks = [
    {
      id: 'whatsapp',
      icon: 'bi bi-whatsapp',
      label: 'WhatsApp',
      value: '(11) 97507-2008',
      href: 'https://wa.me/5511975072008'
    },
    {
      id: 'email',
      icon: 'bi bi-envelope',
      label: 'Email',
      value: 'matheus.abib.ma@gmail.com',
      action: copyEmail
    },
    {
      id: 'linkedin',
      icon: 'bi bi-linkedin',
      label: 'LinkedIn',
      value: '/in/matheusabib',
      href: 'https://www.linkedin.com/in/matheusabib/'
    },
    {
      id: 'github',
      icon: 'bi bi-github',
      label: 'GitHub',
      value: '/MatheusAbib',
      href: 'https://github.com/MatheusAbib'
    }
  ];

  const renderFieldError = (field) => {
    if (!fieldErrors[field]) {
      return null;
    }

    return (
      <span
        id={`${field}-error`}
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
      <div className="ed-wrap">

        <h2 id="invitation" className="section-title">{en?'Let’s ':'Vamos '}<em>{en?'talk.':'conversar?'}</em></h2>
        <p>{en?'Hiring a developer, building a project together or looking to talk through an idea? Tell me what you have in mind.':'Quer me contratar, desenvolver um projeto comigo ou conversar sobre uma ideia? Me conte o que você tem em mente.'}</p>
        <div className="mail-line"><button type="button" className="mail-address" onClick={copyEmail}>matheus.abib.ma@gmail.com</button>
          <button type="button" onClick={copyEmail} aria-label={t('contact_copy_email')}><i className="bi bi-copy"/></button>
        </div>
        <div className="contact-links-ed">{contactLinks.filter(item=>item.href).map(item=><a key={item.id} href={item.href} target="_blank" rel="noreferrer" data-social-tooltip={item.value} aria-label={`${item.label}: ${item.value}`}><i aria-hidden="true" className={item.icon}/> {item.label} <i className="bi bi-arrow-up-right" aria-hidden="true"/></a>)}</div>
        <button type="button" className="ed-button" onClick={()=>modal.current.showModal()}>{en?'Send a message':'Enviar mensagem'} ↗</button>
      </div>
      {overlay && createPortal(overlay,document.body)}
      <dialog ref={modal} className="message-box" aria-labelledby="message-heading" data-lenis-prevent="" onClick={e=>{if(e.target===e.currentTarget)e.currentTarget.close()}}>
        <div className="message-inner"><div className="message-title"><div><span className="mail-stamp"><i className="bi bi-envelope-paper" aria-hidden="true"/>Matheus Abib</span>
          <h3 id="message-heading">{en?'Write to me':'Me mande uma mensagem'}</h3></div>
        <button type="button" aria-label={en?'Close':'Fechar'} onClick={()=>modal.current.close()}>×</button></div>
        <p className="mail-hint">{en?'Tell me about the role or project and where I can reach you.':'Conte um pouco sobre a vaga ou o projeto e deixe um e-mail para eu responder.'}</p>
        <div className="contact-form-container">
          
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
                <label htmlFor="name">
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
                    id="name"
                    name="name"
                    className={`form-input ${fieldErrors.name ? 'error' : ''}`}
                    value={formData.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder={t('form_placeholder_name')}
                    autoComplete="name"
                    aria-invalid={Boolean(fieldErrors.name)}
                    aria-describedby={
                      fieldErrors.name ? 'name-error' : undefined
                    }
                    required
                  />
                </div>

                {renderFieldError('name')}
              </div>

              <div className="form-group">
                <label htmlFor="email">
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
                    id="email"
                    name="email"
                    className={`form-input ${fieldErrors.email ? 'error' : ''}`}
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder={t('form_placeholder_email')}
                    autoComplete="email"
                    aria-invalid={Boolean(fieldErrors.email)}
                    aria-describedby={
                      fieldErrors.email ? 'email-error' : undefined
                    }
                    required
                  />
                </div>

                {renderFieldError('email')}
              </div>
            </div>

            <div className="form-group full-width">
              <label htmlFor="subject">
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
                  id="subject"
                  name="subject"
                  className={`form-input ${fieldErrors.subject ? 'error' : ''}`}
                  value={formData.subject}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder={t('form_placeholder_subject')}
                  aria-invalid={Boolean(fieldErrors.subject)}
                  aria-describedby={
                    fieldErrors.subject ? 'subject-error' : undefined
                  }
                  required
                />
              </div>

              {renderFieldError('subject')}
            </div>


            <div className="form-group full-width">
              <label htmlFor="message">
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
                  id="message"
                  name="message"
                  className={`form-input ${fieldErrors.message ? 'error' : ''}`}
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder={t('form_placeholder_message')}
                  aria-invalid={Boolean(fieldErrors.message)}
                  aria-describedby={
                    fieldErrors.message ? 'message-error' : undefined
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
        </div>
        </div></dialog>
    </section>
  );
};

export default ContactForm;

