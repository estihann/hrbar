import React, { useState } from "react";
import { Table, Form, InputGroup, Button, Badge } from "react-bootstrap";
import { Employee } from "../mock/employees";

interface EmployeeTableProps {
  employees: Employee[];
  onSelectEmployee: (employee: Employee) => void;
}

const EmployeeTable: React.FC<EmployeeTableProps> = ({
  employees,
  onSelectEmployee,
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState<"name" | "id" | "position" | "email">(
    "name"
  );
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

  // Filter employees
  const filteredEmployees = employees.filter(
    (emp) =>
      emp.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.employment?.position.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Sort employees
  const sortedEmployees = [...filteredEmployees].sort((a, b) => {
    let aValue = "";
    let bValue = "";

    switch (sortBy) {
      case "name":
        aValue = `${a.firstName} ${a.lastName}`;
        bValue = `${b.firstName} ${b.lastName}`;
        break;
      case "id":
        aValue = a.id;
        bValue = b.id;
        break;
      case "position":
        aValue = a.employment?.position || "";
        bValue = b.employment?.position || "";
        break;
      case "email":
        aValue = a.email;
        bValue = b.email;
        break;
    }

    if (sortOrder === "asc") {
      return aValue.localeCompare(bValue);
    } else {
      return bValue.localeCompare(aValue);
    }
  });

  const handleSort = (column: "name" | "id" | "position" | "email") => {
    if (sortBy === column) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortBy(column);
      setSortOrder("asc");
    }
  };

  const getSortIcon = (column: "name" | "id" | "position" | "email") => {
    if (sortBy !== column) return "↕️";
    return sortOrder === "asc" ? "↑" : "↓";
  };

  return (
    <div>
      {/* Search */}
      <div className="mb-4">
        <InputGroup>
          <InputGroup.Text>��</InputGroup.Text>
          <Form.Control
            type="text"
            placeholder="Search by name, ID, position or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </InputGroup>
      </div>

      {/* Results info */}
      <div className="mb-3">
        <Badge bg="info" className="me-2">
          Found: {sortedEmployees.length} of {employees.length} employees
        </Badge>
        {searchTerm && <Badge bg="secondary">Search: "{searchTerm}"</Badge>}
      </div>

      {/* Table */}
      <Table striped bordered hover responsive>
        <thead className="table-dark">
          <tr>
            <th
              style={{ cursor: "pointer" }}
              onClick={() => handleSort("name")}
            >
              Name {getSortIcon("name")}
            </th>
            <th style={{ cursor: "pointer" }} onClick={() => handleSort("id")}>
              ID {getSortIcon("id")}
            </th>
            <th
              style={{ cursor: "pointer" }}
              onClick={() => handleSort("position")}
            >
              Position {getSortIcon("position")}
            </th>
            <th
              style={{ cursor: "pointer" }}
              onClick={() => handleSort("email")}
            >
              Email {getSortIcon("email")}
            </th>
            <th>Department</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {sortedEmployees.map((employee) => (
            <tr key={employee.id}>
              <td>
                <strong>
                  {employee.firstName} {employee.lastName}
                </strong>
                <br />
                <small className="text-muted">{employee.nationality}</small>
              </td>
              <td>
                <Badge bg="primary">{employee.id}</Badge>
              </td>
              <td>
                <div>{employee.employment?.position || "Not specified"}</div>
                <small className="text-muted">
                  $
                  {employee.employment?.salary.toLocaleString() ||
                    "Not specified"}
                </small>
              </td>
              <td>
                <a
                  href={`mailto:${employee.email}`}
                  className="text-decoration-none"
                >
                  {employee.email}
                </a>
              </td>
              <td>
                <Badge bg="secondary">
                  {employee.employment?.department || "Not specified"}
                </Badge>
              </td>
              <td>
                <Button
                  variant="outline-primary"
                  size="sm"
                  onClick={() => onSelectEmployee(employee)}
                >
                  View Details
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      {sortedEmployees.length === 0 && (
        <div className="text-center py-5">
          <h5 className="text-muted">No employees found</h5>
          <p className="text-muted">Try changing your search query</p>
        </div>
      )}
    </div>
  );
};

export default EmployeeTable;
