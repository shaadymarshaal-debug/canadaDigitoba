import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Form, Button, Alert, Row, Col } from 'react-bootstrap';
import axios from 'axios';

const TYPES = ['Express Entry', 'Family Sponsorship', 'Study Permit', 'Work Permit', 'Business Immigration', 'Other'];
const COUNTRIES = ['India', 'Philippines', 'Nigeria', 'United States', 'United Kingdom', 'South Africa', 'Pakistan', 'Brazil', 'China', 'Mexico', 'Ireland', 'Australia', 'Germany', 'France', 'Other'];

export default function ConsultationForm({ dark = false }) {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm();
  const [alert, setAlert] = useState(null);

  const onSubmit = async (data) => {
    setAlert(null);
    try {
      const res = await axios.post('/api/consultation', data);
      setAlert({ variant: 'success', msg: res.data.message });
      reset();
    } catch (err) {
      setAlert({ variant: 'danger', msg: err.response?.data?.message || 'Something went wrong. Please try again.' });
    }
  };

  const wrapClass = dark ? 'cd-form-card' : 'bg-white rounded-3 p-4 shadow-sm border';

  return (
    <div className={wrapClass}>
      <div className="cd-form-title mb-1">Book Your Free Consultation</div>
      <div className="cd-form-sub mb-3">Our experts will contact you within 24 hours.</div>

      {alert && <Alert variant={alert.variant} className="py-2 small">{alert.msg}</Alert>}

      <Form onSubmit={handleSubmit(onSubmit)} noValidate className={dark ? '' : 'cd-contact-form'}>
        <Row className="g-3">
          <Col sm={6}>
            <Form.Group>
              <Form.Label>Full Name *</Form.Label>
              <Form.Control
                placeholder="John Smith"
                isInvalid={!!errors.fullName}
                {...register('fullName', { required: 'Full name is required' })}
              />
              <Form.Control.Feedback type="invalid">{errors.fullName?.message}</Form.Control.Feedback>
            </Form.Group>
          </Col>
          <Col sm={6}>
            <Form.Group>
              <Form.Label>Email *</Form.Label>
              <Form.Control
                type="email"
                placeholder="john@example.com"
                isInvalid={!!errors.email}
                {...register('email', {
                  required: 'Email is required',
                  pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email' },
                })}
              />
              <Form.Control.Feedback type="invalid">{errors.email?.message}</Form.Control.Feedback>
            </Form.Group>
          </Col>
          <Col sm={6}>
            <Form.Group>
              <Form.Label>Phone</Form.Label>
              <Form.Control placeholder="+1 555 000 0000" {...register('phone')} />
            </Form.Group>
          </Col>
          <Col sm={6}>
            <Form.Group>
              <Form.Label>Country</Form.Label>
              <Form.Select {...register('country')}>
                <option value="">Select country…</option>
                {COUNTRIES.map(c => <option key={c}>{c}</option>)}
              </Form.Select>
            </Form.Group>
          </Col>
          <Col xs={12}>
            <Form.Group>
              <Form.Label>Immigration Type</Form.Label>
              <Form.Select {...register('immigrationType')}>
                {TYPES.map(t => <option key={t}>{t}</option>)}
              </Form.Select>
            </Form.Group>
          </Col>
          <Col xs={12}>
            <Form.Group>
              <Form.Label>Notes</Form.Label>
              <Form.Control as="textarea" rows={3} placeholder="Tell us about your situation…" {...register('notes')} />
            </Form.Group>
          </Col>
          <Col xs={12}>
            <Button type="submit" variant="primary" className="w-100 fw-600 py-2" disabled={isSubmitting}>
              {isSubmitting ? 'Submitting…' : 'Book My Consultation'}
            </Button>
          </Col>
        </Row>
      </Form>
    </div>
  );
}
