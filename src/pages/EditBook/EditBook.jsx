import React, { useEffect, useState } from "react";
import { Alert, Card, Col, Container, Row, Spinner } from "react-bootstrap";
import { useNavigate, useParams } from "react-router-dom";

import Layout from "../../components/Layout/Layout";
import BookForm from "../../components/books/BookForm";
import BookPreview from "../../components/books/BookPreview";
import DeleteModal from "../../components/DeleteModal/DeleteModal";
import { deleteBook, getBookById, updateBook } from "../../services/bookService";
import { validateBook } from "../../utils/bookValidation";
import "../../components/books/BookForm.css";

const initialBookState = {
    title: "",
    author: "",
    publisher: "",
    category: "",
    publishYear: "",
    price: "",
    quantity: "",
    isbn: "",
    image: "",
    description: "",
};

const normalizeBookForForm = (bookData = {}) => ({
    title: bookData.title || "",
    author: bookData.author || "",
    publisher: bookData.publisher || "",
    category: bookData.category || "",
    publishYear: bookData.publishYear?.toString() || "",
    price: bookData.price?.toString() || "",
    quantity: bookData.quantity?.toString() || "",
    isbn: bookData.isbn || "",
    image: bookData.image || "",
    description: bookData.description || "",
});

const EditBook = () => {
    const navigate = useNavigate();
    const { id } = useParams();

    const [book, setBook] = useState(initialBookState);
    const [errors, setErrors] = useState({});
    const [apiError, setApiError] = useState("");
    const [successMessage, setSuccessMessage] = useState("");
    const [isLoading, setIsLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);

    useEffect(() => {
        let isMounted = true;

        const loadBook = async () => {
            setIsLoading(true);
            setApiError("");
            setErrors({});

            try {
                const loadedBook = await getBookById(id);

                if (isMounted) {
                    setBook(normalizeBookForForm(loadedBook));
                }
            } catch (error) {
                if (isMounted) {
                    setApiError(
                        error.message || "Unable to load this book for editing."
                    );
                }
            } finally {
                if (isMounted) {
                    setIsLoading(false);
                }
            }
        };

        if (id) {
            loadBook();
        }

        return () => {
            isMounted = false;
        };
    }, [id]);

    const handleChange = (event) => {
        const { name, value } = event.target;

        setBook((previousBook) => ({
            ...previousBook,
            [name]: value,
        }));

        if (errors[name]) {
            setErrors((previousErrors) => ({
                ...previousErrors,
                [name]: "",
            }));
        }

        if (apiError) {
            setApiError("");
        }
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        setApiError("");
        setSuccessMessage("");

        const validationErrors = validateBook(book);

        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        setErrors({});
        setIsSubmitting(true);

        const updatedBook = {
            ...book,
            title: book.title.trim(),
            author: book.author.trim(),
            publisher: book.publisher.trim(),
            isbn: book.isbn.trim(),
            image: book.image.trim(),
            description: book.description.trim(),
            publishYear: Number(book.publishYear),
            price: Number(book.price),
            quantity: Number(book.quantity),
            updatedAt: new Date().toISOString(),
        };

        try {
            const savedBook = await updateBook(id, updatedBook);

            setSuccessMessage(`"${savedBook.title}" was updated successfully.`);

            window.setTimeout(() => {
                navigate(`/books/${id}`, {
                    state: {
                        message: `"${savedBook.title}" was updated successfully.`,
                    },
                });
            }, 1000);
        } catch (error) {
            setApiError(
                error.message || "An unexpected error occurred while updating the book."
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleCancel = () => {
        const hasEnteredData = Object.values(book).some(
            (value) => String(value).trim() !== ""
        );

        if (hasEnteredData) {
            const shouldLeave = window.confirm(
                "Your entered information has not been saved. Do you want to leave this page?"
            );

            if (!shouldLeave) {
                return;
            }
        }

        navigate(`/books/${id}`);
    };

    const handleDelete = async () => {
        setApiError("");
        setIsDeleting(true);

        try {
            await deleteBook(id);
            setShowDeleteModal(false);
            navigate("/");
        } catch (error) {
            setApiError(
                error.message || "An unexpected error occurred while deleting the book."
            );
            setShowDeleteModal(false);
        } finally {
            setIsDeleting(false);
        }
    };

    return (
        <Layout>
            <main className="add-book-page py-5">
                <Container>
                    <div className="add-book-heading mb-4">
                        <p className="text-primary fw-semibold mb-1">
                            Library Management System
                        </p>

                        <h1 className="mb-2">Edit Book</h1>

                        <p className="text-muted mb-0">
                            Update the information below and save your changes.
                        </p>
                    </div>

                    {successMessage && (
                        <Alert variant="success" role="status">
                            {successMessage}
                        </Alert>
                    )}

                    {apiError && (
                        <Alert variant="danger" role="alert">
                            {apiError}
                        </Alert>
                    )}

                    {isLoading ? (
                        <div className="text-center py-5">
                            <Spinner animation="border" variant="primary" />
                            <p className="mt-3 text-muted">Loading book details...</p>
                        </div>
                    ) : (
                        <Row className="g-4">
                            <Col lg={8}>
                                <Card className="book-form-card shadow-sm">
                                    <Card.Body className="p-4">
                                        <div className="d-flex justify-content-between align-items-center mb-4">
                                            <Card.Title className="mb-0">
                                                Book Information
                                            </Card.Title>

                                            <button
                                                type="button"
                                                className="btn btn-outline-danger"
                                                onClick={() => setShowDeleteModal(true)}
                                                disabled={isSubmitting}
                                            >
                                                Delete Book
                                            </button>
                                        </div>

                                        <BookForm
                                            book={book}
                                            errors={errors}
                                            apiError={apiError}
                                            isSubmitting={isSubmitting}
                                            onChange={handleChange}
                                            onSubmit={handleSubmit}
                                            onCancel={handleCancel}
                                            submitLabel="Save Changes"
                                            submittingLabel="Saving changes..."
                                        />
                                    </Card.Body>
                                </Card>
                            </Col>

                            <Col lg={4}>
                                <div className="book-preview-sticky">
                                    <h2 className="h5 mb-3">Live Preview</h2>
                                    <BookPreview book={book} />
                                </div>
                            </Col>
                        </Row>
                    )}
                </Container>
            </main>

            <DeleteModal
                show={showDeleteModal}
                itemName={book.title || "this book"}
                isDeleting={isDeleting}
                onHide={() => setShowDeleteModal(false)}
                onConfirm={handleDelete}
            />
        </Layout>
    );
};

export default EditBook;
