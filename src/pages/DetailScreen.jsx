import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchProjectById } from '../store/slices/projectSlice';
import { Card, Table, Button, Spinner, Alert } from 'react-bootstrap';

const DetailScreen = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { currentProject: project, loading, error } = useSelector((state) => state.projects);
  const { user } = useSelector((state) => state.auth);

  useEffect(() => { dispatch(fetchProjectById(id)); }, [dispatch, id]);

  if (loading) {
    return (<div className="text-center mt-5"><Spinner animation="border" /></div>);
  }

  if (error) {
    return (<Alert variant="danger" className="mt-3">Error: {error}</Alert>);
  }

  if (!project) {
    return null;
  }

  const canCreateTask = user?.role === 'ADMIN' || user?.role === 'MANAGER';

  return (
    <div className="container mt-4">
      <Button variant="secondary" onClick={() => navigate('/')} className="mb-3">
        Back to Dashboard
      </Button>

      <Card className="mb-4">
        <Card.Header as="h3">Project Details</Card.Header>
        <Card.Body>
          <Card.Title>{project.project_name}</Card.Title>
          <Card.Text>
            <strong>Description:</strong> {project.project_description}
          </Card.Text>
          <div className="row">
            <div className="col-md-6">
              <p><strong>Status:</strong> {project.status}</p>
              <p><strong>Hours Consumed:</strong> {project.hours_consumed}</p>
            </div>
            <div className="col-md-6">
              <p><strong>Start Date:</strong> {new Date(project.start_date).toLocaleDateString()}</p>
              <p><strong>End Date:</strong> {new Date(project.end_date).toLocaleDateString()}</p>
            </div>
          </div>
        </Card.Body>
      </Card>

      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4>Tasks</h4>
        {canCreateTask && (
          <Button variant="primary" onClick={() => navigate(`/project/${id}/task/create`)}>
            Create Task
          </Button>
        )}
      </div>

      {project.tasks && project.tasks.length > 0 ? (
        <Table striped bordered hover>
          <thead>
            <tr>
              <th>Task Name</th>
              <th>Description</th>
              <th>Status</th>
              <th>Hours Consumed</th>
              <th>Assigned To</th>
              <th>Start Date</th>
              <th>End Date</th>
            </tr>
          </thead>
          <tbody>
            {project.tasks.map((task) => (
              <tr key={task.id}>
                <td>{task.task_name}</td>
                <td>{task.task_description}</td>
                <td>{task.status}</td>
                <td>{task.hours_consumed}</td>
                <td>{task.user_assigned?.username || 'Unassigned'}</td>
                <td>{new Date(task.start_date).toLocaleDateString()}</td>
                <td>{new Date(task.end_date).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      ) : (
        <Alert variant="info">No tasks available for this project.</Alert>
      )}
    </div>
  );
};

export default DetailScreen;
