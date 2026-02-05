import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { createTask } from '../store/slices/projectSlice';
import { fetchUsers } from '../store/slices/userSlice';
import { Form, Button, Card, Alert } from 'react-bootstrap';

const TaskCreateScreen = () => {
  const { id: projectId } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const { list: users } = useSelector((state) => state.users);
  const [formData, setFormData] = useState({
    task_name: '',
    task_description: '',
    user_assigned_id: '',
    start_date: '',
    end_date: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  const getAssignableUsers = () => {
    if (user?.role === 'ADMIN') {
      return users.filter((u) => u.role === 'MANAGER' || u.role === 'USER');
    }
    if (user?.role === 'MANAGER') {
      return users.filter((u) => u.role === 'USER');
    }
    return [];
  };

  const assignableUsers = getAssignableUsers();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.task_name) {
      setError('Task name is required.');
      return;
    }

    try {
      await dispatch(createTask({ projectId, taskData: formData })).unwrap();
      setSuccess(true);
      setTimeout(() => navigate(`/project/${projectId}`), 1500);
    } catch (err) {
      setError(err.message || 'Failed to create task.');
    }
  };

  return (
    <div className="container mt-4">
      <Button variant="secondary" onClick={() => navigate(`/project/${projectId}`)} className="mb-3">
        Back to Project Details
      </Button>

      <Card>
        <Card.Header as="h3">Create New Task</Card.Header>
        <Card.Body>
          {error && <Alert variant="danger">{error}</Alert>}
          {success && <Alert variant="success">Task created successfully!</Alert>}

          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Task Name *</Form.Label>
              <Form.Control
                type="text"
                name="task_name"
                value={formData.task_name}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Task Description</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="task_description"
                value={formData.task_description}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Assign to User</Form.Label>
              <Form.Select
                name="user_assigned_id"
                value={formData.user_assigned_id}
                onChange={handleChange}
              >
                <option value="">Select a user...</option>
                {assignableUsers.map((assignableUser) => (
                  <option key={assignableUser.id} value={assignableUser.id}>
                    {assignableUser.first_name} {assignableUser.last_name} ({assignableUser.role})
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
              Create Task
            </Button>
          </Form>
        </Card.Body>
      </Card>
    </div>
  );
};

export default TaskCreateScreen;
