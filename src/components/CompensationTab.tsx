import React from "react";
import { Card, Row, Col, Badge } from "react-bootstrap";
import { Employee } from "../mock/employees";

interface CompensationTabProps {
  employee: Employee;
}

const CompensationTab: React.FC<CompensationTabProps> = ({ employee }) => {
  if (!employee.compensation) {
    return (
      <Card>
        <Card.Body>
          <p className="text-muted">No compensation information available</p>
        </Card.Body>
      </Card>
    );
  }

  const totalCompensation =
    employee.compensation.baseSalary + employee.compensation.bonus;

  return (
    <Card>
      <Card.Header>
        <h5 className="mb-0">Compensation Information</h5>
        <small className="text-muted">
          Salary, bonuses, and benefits details
        </small>
      </Card.Header>
      <Card.Body>
        <Row>
          <Col md={4}>
            <div className="mb-3">
              <strong>Base Salary:</strong>
              <div className="text-muted fs-5">
                ${employee.compensation.baseSalary.toLocaleString()}
              </div>
            </div>
          </Col>
          <Col md={4}>
            <div className="mb-3">
              <strong>Annual Bonus:</strong>
              <div className="text-muted fs-5">
                ${employee.compensation.bonus.toLocaleString()}
              </div>
            </div>
          </Col>
          <Col md={4}>
            <div className="mb-3">
              <strong>Total Compensation:</strong>
              <div className="text-success fs-5 fw-bold">
                ${totalCompensation.toLocaleString()}
              </div>
            </div>
          </Col>
        </Row>
        <Row>
          <Col md={12}>
            <div className="mb-3">
              <strong>Benefits Package:</strong>
              <div className="mt-2">
                {employee.compensation.benefits.map((benefit, index) => (
                  <Badge key={index} bg="secondary" className="me-2 mb-2">
                    {benefit}
                  </Badge>
                ))}
              </div>
            </div>
          </Col>
        </Row>
      </Card.Body>
    </Card>
  );
};

export default CompensationTab;
