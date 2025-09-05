import React from "react";
import { Card, Row, Col, Badge, Alert } from "react-bootstrap";
import { Employee, Comment } from "../mock/employees";

interface CommentsTabProps {
  employee: Employee;
}

const CommentsTab: React.FC<CommentsTabProps> = ({ employee }) => {
  if (!employee.comments || employee.comments.length === 0) {
    return (
      <Card>
        <Card.Body>
          <Alert variant="info">
            <h5>No Comments Available</h5>
            <p className="mb-0">There are no comments for this employee yet.</p>
          </Alert>
        </Card.Body>
      </Card>
    );
  }

  const getCommentTypeVariant = (type: Comment["type"]) => {
    switch (type) {
      case "performance":
        return "success";
      case "manager":
        return "primary";
      case "hr":
        return "warning";
      case "general":
        return "secondary";
      default:
        return "secondary";
    }
  };

  const getCommentTypeLabel = (type: Comment["type"]) => {
    switch (type) {
      case "performance":
        return "Performance Review";
      case "manager":
        return "Management Note";
      case "hr":
        return "HR Note";
      case "general":
        return "General Comment";
      default:
        return "Comment";
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  // Sort comments by date (newest first)
  const sortedComments = [...employee.comments].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <Card>
      <Card.Header>
        <h5 className="mb-0">Employee Comments</h5>
        <small className="text-muted">
          Reviews, notes, and feedback from managers and colleagues
        </small>
      </Card.Header>
      <Card.Body>
        <Row>
          <Col md={12}>
            <div className="mb-3">
              <Badge bg="info" className="me-2">
                Total Comments: {employee.comments.length}
              </Badge>
              <Badge bg="success" className="me-2">
                Performance:{" "}
                {
                  employee.comments.filter((c) => c.type === "performance")
                    .length
                }
              </Badge>
              <Badge bg="primary" className="me-2">
                Management:{" "}
                {employee.comments.filter((c) => c.type === "manager").length}
              </Badge>
              <Badge bg="warning" className="me-2">
                HR: {employee.comments.filter((c) => c.type === "hr").length}
              </Badge>
              <Badge bg="secondary">
                General:{" "}
                {employee.comments.filter((c) => c.type === "general").length}
              </Badge>
            </div>
          </Col>
        </Row>

        <div className="comments-list">
          {sortedComments.map((comment, index) => (
            <Card
              key={comment.id}
              className="mb-3 border-start border-4"
              style={{
                borderLeftColor: `var(--bs-${getCommentTypeVariant(
                  comment.type
                )})`,
              }}
            >
              <Card.Body>
                <div className="d-flex justify-content-between align-items-start mb-2">
                  <div>
                    <Badge
                      bg={getCommentTypeVariant(comment.type)}
                      className="mb-2"
                    >
                      {getCommentTypeLabel(comment.type)}
                    </Badge>
                    <h6 className="mb-1">
                      <strong>{comment.author}</strong>
                    </h6>
                    <small className="text-muted">
                      {formatDate(comment.date)}
                    </small>
                  </div>
                </div>
                <p className="mb-0 mt-2">{comment.content}</p>
              </Card.Body>
            </Card>
          ))}
        </div>

        {/* Summary section */}
        <Card className="mt-4 bg-light">
          <Card.Body>
            <h6 className="mb-3">Comments Summary</h6>
            <Row>
              <Col md={6}>
                <div className="mb-2">
                  <strong>Most Recent Comment:</strong>
                  <div className="text-muted">
                    {formatDate(sortedComments[0].date)} by{" "}
                    {sortedComments[0].author}
                  </div>
                </div>
              </Col>
              <Col md={6}>
                <div className="mb-2">
                  <strong>Comment Frequency:</strong>
                  <div className="text-muted">
                    {employee.comments.length} comments total
                  </div>
                </div>
              </Col>
            </Row>
          </Card.Body>
        </Card>
      </Card.Body>
    </Card>
  );
};

export default CommentsTab;
