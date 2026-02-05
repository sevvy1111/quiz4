import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProjects } from '../store/slices/projectSlice';
import { useNavigate } from 'react-router-dom';
import { Table, Collapse, Button, Spinner, Alert } from 'react-bootstrap';

const HomeScreen = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { list: projects, loading, error } = useSelector((state) => state.projects);
  const { user } = useSelector((state) => state.auth);
  const [openRows, setOpenRows] = useState({});

  useEffect(() => {
    dispatch(fetchProjects());
  }, [dispatch]);

  const toggleRow = (projectId) => {
    setOpenRows((prev) => ({
      ...prev,
      [projectId]: !prev[projectId],
    }));
  };

  const handleViewDetails = (projectId) => {
    navigate(`/project/${projectId}`);
  };

  if (loading) {
    return (
      <div className="text-center mt-5">
        <Spinner animation="border" />
      </div>
    );
  }

  if (error) {
    return (
      <Alert variant="danger" className="mt-3">
        Error: {error}
      </Alert>
    );
  }

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Projects Dashboard</h2>
        {user?.role === 'ADMIN' && (
          <Button variant="primary" onClick={() => navigate('/project/create')}>
            Create Project
          </Button>
        )}
      </div>

      <Table striped bordered hover>
        <thead>
          <tr>
            <th>Project Name</th>
            <th>Status</th>
            <th>Hours Consumed</th>
            <th>Start Date</th>
            <th>End Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {projects.map((project) => (
            <React.Fragment key={project.id}>
              <tr onClick={() => toggleRow(project.id)} style={{ cursor: 'pointer' }}>
                <td>{project.project_name}</td>
                <td>{project.status}</td>
                <td>{project.hours_consumed}</td>
                <td>{new Date(project.start_date).toLocaleDateString()}</td>
                <td>{new Date(project.end_date).toLocaleDateString()}</td>
                <td>
                  <Button
                    size="sm"
                    variant="info"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleViewDetails(project.id);
                    }}
                  >
                    View Details
                  </Button>
                </td>
              </tr>
              <tr>
                <td colSpan="6" style={{ padding: 0 }}>
                  <Collapse in={openRows[project.id]}>
                    <div className="p-3 bg-light">
                      <p><strong>Description:</strong> {project.project_description}</p>
                      {project.tasks && project.tasks.length > 0 && (
                        <div>
                          <strong>Tasks:</strong>
                          <ul>
                            {project.tasks.map((task) => (
                              <li key={task.id}>
                                {task.task_name} - {task.status} ({task.hours_consumed} hours)
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </Collapse>
                </td>
              </tr>
            </React.Fragment>
          ))}
        </tbody>
      </Table>

      {projects.length === 0 && (
        <div className="text-center mt-4">
          <p>No projects available.</p>
        </div>
      )}
    </div>
  );
};

export default HomeScreen;
