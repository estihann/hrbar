import React, { useState } from "react";
import { Container, Navbar } from "react-bootstrap";
import { employees, Employee } from "./mock/employees";
import EmployeeTable from "./components/EmployeeTable";
import EmployeeDetails from "./components/EmployeeDetails";
import "./App.css";

function App() {
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(
    null
  );

  const handleSelectEmployee = (employee: Employee) => {
    setSelectedEmployee(employee);
  };

  const handleBackToList = () => {
    setSelectedEmployee(null);
  };

  return (
    <div className="App">
      {/* Header */}
      <Navbar bg="dark" variant="dark" className="mb-4">
        <Container>
          <Navbar.Brand>
            <strong>HR Platform</strong>
          </Navbar.Brand>
          <Navbar.Text className="text-light">
            {selectedEmployee
              ? `Employee Information: ${selectedEmployee.firstName} ${selectedEmployee.lastName}`
              : "Employee Management System"}
          </Navbar.Text>
        </Container>
      </Navbar>

      <Container>
        {!selectedEmployee ? (
          // First page - employee table
          <>
            <div className="bg-primary text-white p-4 rounded mb-4">
              <h2 className="mb-3">Employee Directory</h2>
              <p className="mb-0">
                Browse all company employees. Use search and sorting to quickly
                find the employee you need.
              </p>
            </div>

            <EmployeeTable
              employees={employees}
              onSelectEmployee={handleSelectEmployee}
            />
          </>
        ) : (
          // Second page - detailed employee information
          <EmployeeDetails
            employee={selectedEmployee}
            onBack={handleBackToList}
          />
        )}
      </Container>
    </div>
  );
}

export default App;
