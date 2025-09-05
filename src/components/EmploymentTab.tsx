import React from "react";
import { Card, Row, Col } from "react-bootstrap";
import { Employee } from "../mock/employees";

interface EmploymentTabProps {
  employee: Employee;
}

const EmploymentTab: React.FC<EmploymentTabProps> = ({ employee }) => {
  if (!employee.employment) {
    return (
      <Card>
        <Card.Body>
          <p className="text-muted">No employment information available</p>
        </Card.Body>
      </Card>
    );
  }

  return (
    <Card>
      <Card.Header>
        <h5 className="mb-0">Employment Information</h5>
        <small className="text-muted">
          Current position and employment details
        </small>
      </Card.Header>
      <Card.Body>
        <Row>
          <Col md={6}>
            <div className="mb-3">
              <strong>Position:</strong>
              <div className="text-muted">{employee.employment.position}</div>
            </div>
            <div className="mb-3">
              <strong>Department:</strong>
              <div className="text-muted">{employee.employment.department}</div>
            </div>
          </Col>
          <Col md={6}>
            <div className="mb-3">
              <strong>Start Date:</strong>
              <div className="text-muted">
                {new Date(employee.employment.startDate).toLocaleDateString()}
              </div>
            </div>
            <div className="mb-3">
              <strong>Salary:</strong>
              <div className="text-muted">
                ${employee.employment.salary.toLocaleString()}
              </div>
            </div>
          </Col>
        </Row>
      </Card.Body>
    </Card>
  );
};

export default EmploymentTab;
