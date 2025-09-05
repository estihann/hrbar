import React from "react";
import { Card, Row, Col, Badge, ProgressBar } from "react-bootstrap";
import { Employee } from "../mock/employees";

interface PerformanceTabProps {
  employee: Employee;
}

const PerformanceTab: React.FC<PerformanceTabProps> = ({ employee }) => {
  if (!employee.performance) {
    return (
      <Card>
        <Card.Body>
          <p className="text-muted">No performance information available</p>
        </Card.Body>
      </Card>
    );
  }

  const ratingPercentage = (employee.performance.rating / 5) * 100;

  return (
    <Card>
      <Card.Header>
        <h5 className="mb-0">Performance Information</h5>
        <small className="text-muted">
          Employee performance metrics and goals
        </small>
      </Card.Header>
      <Card.Body>
        <Row>
          <Col md={12}>
            <div className="mb-4">
              <strong>Performance Rating:</strong>
              <div className="d-flex align-items-center mt-2">
                <ProgressBar
                  now={ratingPercentage}
                  label={`${employee.performance.rating}/5`}
                  className="flex-grow-1 me-3"
                  variant={
                    ratingPercentage >= 80
                      ? "success"
                      : ratingPercentage >= 60
                      ? "warning"
                      : "danger"
                  }
                />
                <Badge
                  bg={
                    ratingPercentage >= 80
                      ? "success"
                      : ratingPercentage >= 60
                      ? "warning"
                      : "danger"
                  }
                >
                  {employee.performance.rating}/5
                </Badge>
              </div>
            </div>
          </Col>
        </Row>
        <Row>
          <Col md={6}>
            <div className="mb-3">
              <strong>Current Goals:</strong>
              <ul className="list-unstyled mt-2">
                {employee.performance.goals.map((goal, index) => (
                  <li key={index} className="text-muted mb-1">
                    <i className="bi bi-arrow-right me-2"></i>
                    {goal}
                  </li>
                ))}
              </ul>
            </div>
          </Col>
          <Col md={6}>
            <div className="mb-3">
              <strong>Key Achievements:</strong>
              <ul className="list-unstyled mt-2">
                {employee.performance.achievements.map((achievement, index) => (
                  <li key={index} className="text-muted mb-1">
                    <i className="bi bi-check-circle me-2 text-success"></i>
                    {achievement}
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

export default PerformanceTab;
