import React from "react";
import ConfirmDialog from "../ConfirmDialog/ConfirmDialog";

const DeleteModal = ({ show, onHide, onConfirm, itemName, isDeleting }) => {
    return (
        <ConfirmDialog
            show={show}
            title="Delete Book"
            message={`Are you sure you want to delete "${itemName}"? This action cannot be undone.`}
            confirmText={isDeleting ? "Deleting..." : "Delete"}
            cancelText="Cancel"
            variant="danger"
            onConfirm={onConfirm}
            onHide={onHide}
            isConfirming={isDeleting}
        />
    );
};

export default DeleteModal;
