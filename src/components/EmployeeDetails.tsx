import React, { useState } from "react";
import { Container, Row, Col, Nav, Button, Card } from "react-bootstrap";
import { Employee } from "../mock/employees";
import EmployeeInfo from "./EmployeeInfo";
import EmploymentTab from "./EmploymentTab";
import PerformanceTab from "./PerformanceTab";
import CompensationTab from "./CompensationTab";
import DevelopmentTab from "./DevelopmentTab";
import CommentsTab from "./CommentsTab";

interface EmployeeDetailsProps {
  employee: Employee;
  onBack: () => void;
}

const EmployeeDetails: React.FC<EmployeeDetailsProps> = ({
  employee,
  onBack,
}) => {
  const [activeTab, setActiveTab] = useState("personal");

  const renderTabContent = () => {
    switch (activeTab) {
      case "personal":
        return <EmployeeInfo employee={employee} />;
      case "employment":
        return <EmploymentTab employee={employee} />;
      case "performance":
        return <PerformanceTab employee={employee} />;
      case "compensation":
        return <CompensationTab employee={employee} />;
      case "development":
        return <DevelopmentTab employee={employee} />;
      case "comments":
        return <CommentsTab employee={employee} />;
      default:
        return <EmployeeInfo employee={employee} />;
    }
  };

  return (
    <Container>
      {/* Заголовок с кнопкой возврата */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="mb-1">
            {employee.firstName} {employee.lastName}
          </h2>
          <p className="text-muted mb-0">
            {employee.employment?.position || "Position not specified"} •{" "}
            {employee.employment?.department || "Department not specified"}
          </p>
        </div>
        <Button variant="outline-secondary" onClick={onBack}>
          ← Back to List
        </Button>
      </div>

      {/* Краткая информация */}
      <Card className="mb-4 bg-light">
        <Card.Body>
          <Row>
            <Col md={3}>
              <strong>Employee ID:</strong>
              <div className="text-muted">{employee.id}</div>
            </Col>
            <Col md={3}>
              <strong>Email:</strong>
              <div className="text-muted">{employee.email}</div>
            </Col>
            <Col md={3}>
              <strong>Age:</strong>
              <div className="text-muted">{employee.age} years old</div>
            </Col>
            <Col md={3}>
              <strong>Nationality:</strong>
              <div className="text-muted">{employee.nationality}</div>
            </Col>
          </Row>
        </Card.Body>
      </Card>

      {/* Навигация по вкладкам */}
      <Nav variant="tabs" className="mb-4">
        <Nav.Item>
          <Nav.Link
            active={activeTab === "personal"}
            onClick={() => setActiveTab("personal")}
          >
            Personal Info
          </Nav.Link>
        </Nav.Item>
        <Nav.Item>
          <Nav.Link
            active={activeTab === "employment"}
            onClick={() => setActiveTab("employment")}
          >
            Employment
          </Nav.Link>
        </Nav.Item>
        <Nav.Item>
          <Nav.Link
            active={activeTab === "performance"}
            onClick={() => setActiveTab("performance")}
          >
            Performance
          </Nav.Link>
        </Nav.Item>
        <Nav.Item>
          <Nav.Link
            active={activeTab === "compensation"}
            onClick={() => setActiveTab("compensation")}
          >
            Compensation
          </Nav.Link>
        </Nav.Item>
        <Nav.Item>
          <Nav.Link
            active={activeTab === "development"}
            onClick={() => setActiveTab("development")}
          >
            Development
          </Nav.Link>
        </Nav.Item>
        <Nav.Item>
          <Nav.Link
            active={activeTab === "comments"}
            onClick={() => setActiveTab("comments")}
          >
            Comments
            {employee.comments && employee.comments.length > 0 && (
              <span className="badge bg-primary ms-2">
                {employee.comments.length}
              </span>
            )}
          </Nav.Link>
        </Nav.Item>
      </Nav>

      {/* Содержимое вкладок */}
      <Row>
        <Col>{renderTabContent()}</Col>
      </Row>
    </Container>
  );
};

export default EmployeeDetails;
