import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Form, Button, Alert, Row, Col } from 'react-bootstrap';
import axios from 'axios';

export default function ContactForm() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm();
  const [alert, setAlert] = useState(null);

  const onSubmit = async (data) => {
    setAlert(null);
    try {
      const res = await axios.post('/api/contact', data);
      setAlert({ variant: 'success', msg: res.data.message });
      reset();
    } catch (err) {
      setAlert({ variant: 'danger', msg: err.response?.data?.message || 'Something went wrong. Please try again.' });
    }
  };

  return (
    <div className="cd-contact-form">
      {alert && <Alert variant={alert.variant} className="py-2 small mb-3">{alert.msg}</Alert>}

      <Form onSubmit={handleSubmit(onSubmit)} noValidate>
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
              <Form.Label>Email Address *</Form.Label>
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
              <Form.Label>Phone Number</Form.Label>
              <Form.Control type="tel" placeholder="+1 555 000 0000" {...register('phone')} />
            </Form.Group>
          </Col>
          <Col sm={6}>
            <Form.Group>
              <Form.Label>Country of Residence</Form.Label>
              <Form.Control placeholder="e.g. Nigeria" {...register('country')} />
            </Form.Group>
          </Col>
          <Col xs={12}>
            <Form.Group>
              <Form.Label>Message</Form.Label>
              <Form.Control
                as="textarea"
                rows={5}
                placeholder="Tell us about your immigration goals…"
                {...register('message')}
              />
            </Form.Group>
          </Col>
          <Col xs={12}>
            <Button type="submit" variant="primary" className="w-100 fw-600 py-2" disabled={isSubmitting}>
              {isSubmitting ? 'Sending…' : 'Send Message'}
            </Button>
          </Col>
        </Row>
      </Form>
    </div>
  );
}
