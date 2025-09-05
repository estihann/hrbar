import React from "react";
import { Card, Row, Col, Badge } from "react-bootstrap";
import { Employee } from "../mock/employees";

interface DevelopmentTabProps {
  employee: Employee;
}

const DevelopmentTab: React.FC<DevelopmentTabProps> = ({ employee }) => {
  if (!employee.development) {
    return (
      <Card>
        <Card.Body>
          <p className="text-muted">No development information available</p>
        </Card.Body>
      </Card>
    );
  }

  return (
    <Card>
      <Card.Header>
        <h5 className="mb-0">Development Information</h5>
        <small className="text-muted">
          Skills, training, and career development
        </small>
      </Card.Header>
      <Card.Body>
        <Row>
          <Col md={6}>
            <div className="mb-4">
              <strong>Current Skills:</strong>
              <div className="mt-2">
                {employee.development.skills.map((skill, index) => (
                  <Badge key={index} bg="primary" className="me-2 mb-2">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
            <div className="mb-4">
              <strong>Training Completed:</strong>
              <ul className="list-unstyled mt-2">
                {employee.development.trainingCompleted.map(
                  (training, index) => (
                    <li key={index} className="text-muted mb-1">
                      <i className="bi bi-mortarboard me-2 text-info"></i>
                      {training}
                    </li>
                  )
                )}
              </ul>
            </div>
          </Col>
          <Col md={6}>
            <div className="mb-4">
              <strong>Career Goals:</strong>
              <ul className="list-unstyled mt-2">
                {employee.development.careerGoals.map((goal, index) => (
                  <li key={index} className="text-muted mb-1">
                    <i className="bi bi-target me-2 text-warning"></i>
                    {goal}
                  </li>
                ))}
              </ul>
            </div>
          </Col>
        </Row>
      </Card.Body>
    </Card>
  );
};

export default DevelopmentTab;
