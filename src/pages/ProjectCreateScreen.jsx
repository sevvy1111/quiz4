import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { createProject } from '../store/slices/projectSlice';
import { fetchUsers } from '../store/slices/userSlice';
import { Form, Button, Card, Alert } from 'react-bootstrap';

const ProjectCreateScreen = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { list: users } = useSelector((state) => state.users);
  const [formData, setFormData] = useState({
    project_name: '',
    project_description: '',
    user_assigned_id: '',
    start_date: '',
    end_date: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  const managers = users.filter((user) => user.role === 'MANAGER');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.project_name || !formData.user_assigned_id) {
      setError('Project name and assigned manager are required.');
      return;
    }

    try {
      await dispatch(createProject(formData)).unwrap();
      setSuccess(true);
      setTimeout(() => navigate('/'), 1500);
    } catch (err) {
      setError(err.message || 'Failed to create project.');
    }
  };

  return (
    <div className="container mt-4">
      <Button variant="secondary" onClick={() => navigate('/')} className="mb-3">
        Back to Dashboard
      </Button>

      <Card>
        <Card.Header as="h3">Create New Project</Card.Header>
        <Card.Body>
          {error && <Alert variant="danger">{error}</Alert>}
          {success && <Alert variant="success">Project created successfully!</Alert>}

          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Project Name *</Form.Label>
              <Form.Control
                type="text"
                name="project_name"
                value={formData.project_name}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Project Description</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="project_description"
                value={formData.project_description}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Assign to Manager *</Form.Label>
              <Form.Select
                name="user_assigned_id"
                value={formData.user_assigned_id}
                onChange={handleChange}
                required
              >
                <option value="">Select a manager...</option>
                {managers.map((manager) => (
                  <option key={manager.id} value={manager.id}>
                    {manager.first_name} {manager.last_name} ({manager.email})
                  </option>
                ))}
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Start Date</Form.Label>
              <Form.Control
                type="date"
                name="start_date"
                value={formData.start_date}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>End Date</Form.Label>
              <Form.Control
                type="date"
                name="end_date"
                value={formData.end_date}
                onChange={handleChange}
              />
            </Form.Group>

            <Button variant="primary" type="submit">
              Create Project
            </Button>
          </Form>
        </Card.Body>
      </Card>
    </div>
  );
};

export default ProjectCreateScreen;
