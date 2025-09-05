import React from "react";
import { Card, Row, Col } from "react-bootstrap";
import { Employee } from "../mock/employees";

interface EmployeeInfoProps {
  employee: Employee;
}

const EmployeeInfo: React.FC<EmployeeInfoProps> = ({ employee }) => {
  return (
    <Card className="mb-4">
      <Card.Header>
        <h5 className="mb-0">Personal Information</h5>
        <small className="text-muted">Employee's personal details</small>
      </Card.Header>
      <Card.Body>
        <Row>
          <Col md={6}>
            <div className="mb-3">
              <strong>Surname:</strong>
              <div className="text-muted">{employee.lastName}</div>
            </div>
            <div className="mb-3">
              <strong>ID:</strong>
              <div className="text-muted">{employee.id}</div>
            </div>
            <div className="mb-3">
              <strong>Age:</strong>
              <div className="text-muted">{employee.age}</div>
            </div>
          </Col>
          <Col md={6}>
            <div className="mb-3">
              <strong>First Name:</strong>
              <div className="text-muted">{employee.firstName}</div>
            </div>
            <div className="mb-3">
              <strong>Email:</strong>
              <div className="text-muted">{employee.email}</div>
            </div>
            <div className="mb-3">
              <strong>Gender:</strong>
              <div className="text-muted">{employee.gender}</div>
            </div>
          </Col>
        </Row>
        <Row>
          <Col>
            <div className="mb-3">
              <strong>Nationality:</strong>
              <div className="text-muted">{employee.nationality}</div>
            </div>
          </Col>
        </Row>
      </Card.Body>
    </Card>
  );
};

export default EmployeeInfo;
