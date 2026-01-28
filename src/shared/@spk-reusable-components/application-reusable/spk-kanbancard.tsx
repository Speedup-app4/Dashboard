import React, { Fragment } from "react";
import { Card } from "react-bootstrap";

interface Types {
    createdDate: string;
    daysLeft: number;
    tags: string[];
    description?: string;
    title?: string;
    comments: string;
    likes: string;
    avatars: string[];
    Content?: boolean;
    imgSrc?: boolean;
    src?: any;
}

interface SpkKanbanCardProps {
    kanban: Types;
    cardClass?: string;
}

const SpkKanbanCard: React.FC<SpkKanbanCardProps> = ({ kanban, cardClass }) => {
    return (
        <Fragment>
            <Card className={`custom-card ${cardClass || ""}`}>
                <Card.Body className="p-0">
                    <div className="p-3 kanban-board-head">
                        <div className="d-flex text-muted justify-content-between mb-1 fs-12 fw-medium">
                            <div>
                                <i className="ri-time-line me-1 align-middle d-inline-block"></i>
                                Requested - {kanban.createdDate}
                            </div>
                            <div>{kanban.daysLeft} phút trước</div>
                        </div>
                        {kanban.Content &&
                            <div className="kanban-content mt-2">
                                <h6 className="fw-medium mb-1 fs-15">{kanban.title}</h6>
                                <div className="kanban-task-description">
                                    <div className="task-badges">
                                        {kanban.tags.map((tag, index) => (
                                            <span key={index} className={`badge bg-success bg-opacity-25 text-success ${index !== 0 ? "ms-1" : ""}`}>
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        }
                        
                    </div>
                </Card.Body>
            </Card>
        </Fragment>
    );
};

export default SpkKanbanCard;
