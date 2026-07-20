import React from "react";
import { Button, Modal } from "react-bootstrap";

const ConfirmDialog = ({
    show,
    title,
    message,
    confirmText = "Confirm",
    cancelText = "Cancel",
    variant = "danger",
    onConfirm,
    onHide,
    isConfirming = false,
}) => {
    return (
        <Modal show={show} onHide={onHide} centered>
            <Modal.Header closeButton>
                <Modal.Title>{title}</Modal.Title>
            </Modal.Header>

            <Modal.Body>{message}</Modal.Body>

            <Modal.Footer>
                <Button variant="secondary" onClick={onHide} disabled={isConfirming}>
                    {cancelText}
                </Button>

                <Button variant={variant} onClick={onConfirm} disabled={isConfirming}>
                    {isConfirming ? "Processing..." : confirmText}
                </Button>
            </Modal.Footer>
        </Modal>
    );
};

export default ConfirmDialog;
