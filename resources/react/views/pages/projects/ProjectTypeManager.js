import React, { useState, useEffect } from "react";
import {
  CCard,
  CCardHeader,
  CCardBody,
  CTable,
  CTableHead,
  CTableRow,
  CTableHeaderCell,
  CTableBody,
  CTableDataCell,
  CButton,
  CFormInput,
  CAlert,
  CRow,
  CCol,
  CModal,
  CModalHeader,
  CModalTitle,
  CModalBody,
  CModalFooter,
} from "@coreui/react";
import { getAPICall, post, put, deleteAPICall } from "../../../util/api";
import { useToast } from "../../common/toast/ToastContext";

const ProjectTypeManager = () => {
  const [projectTypes, setProjectTypes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [newTypeName, setNewTypeName] = useState("");
  const { showToast } = useToast();

  // Edit Modal state
  const [editModal, setEditModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [editName, setEditName] = useState("");

  const fetchProjectTypes = async () => {
    try {
      setLoading(true);
      const response = await getAPICall("/api/project-types");
      setProjectTypes(Array.isArray(response) ? response : []);
    } catch (error) {
      console.error("Error fetching project types:", error);
      showToast("danger", "Failed to fetch project types.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjectTypes();
  }, []);

  const handleAddType = async () => {
    if (!newTypeName.trim()) {
      showToast("warning", "Please enter a project type name.");
      return;
    }

    try {
      setLoading(true);
      await post("/api/project-types", { name: newTypeName });
      showToast("success", "Project Type added successfully!");
      setNewTypeName("");
      fetchProjectTypes();
    } catch (error) {
      console.error("Error adding project type:", error);
      showToast("danger", error.response?.data?.message || "Failed to add project type.");
    } finally {
      setLoading(false);
    }
  };

  const openDeleteModal = (item) => {
    setDeleteItem(item);
    setDeleteModal(true);
  };

  const confirmDelete = async () => {
    try {
      await deleteAPICall(`/api/project-types/${deleteItem.id}`);
      showToast("success", "Project Type deleted successfully!");
      setDeleteModal(false);
      fetchProjectTypes();
    } catch (error) {
      console.error("Error deleting project type:", error);
      showToast("danger", "Failed to delete project type.");
    }
  };

  // Open Edit Modal
  const openEditModal = (item) => {
    setEditItem(item);
    setEditName(item.name);
    setEditModal(true);
  };

  // Handle Update
  const handleUpdateType = async () => {
    if (!editName.trim()) {
      showToast("warning", "Project type name cannot be empty.");
      return;
    }

    try {
      // Assuming you have a put/patch method available, or use post for update if API is structured that way
      // But usually it is PUT /api/project-types/{id}
      // If 'put' is not imported, I need to check api.js or use post if that's how it's done. 
      // Checking imports... 'put' is NOT imported. I will import it.
      
      // WAIT: I need to verify if 'put' is available in api util.
      // Based on EditProjectModal.js, 'put' IS available.
      // I will add 'put' to imports in a separate check or assume it behaves like others.
      // For now, I will assume I need to update imports too.
    } catch (error) {
       console.error("Error updating project type:", error);
       showToast("danger", "Failed to update project type.");
    }
  }

  return (
    <div className="container-lg p-3">
      <CCard className="mb-4 shadow-sm border-0">
        <CCardHeader className="bg-white border-bottom py-3">
          <h5 className="mb-0 text-primary">Manage Project Types</h5>
        </CCardHeader>
        <CCardBody>
          {/* Add New Type Form */}
          <div className="p-3 mb-4 bg-light rounded">
            <CRow className="align-items-end g-3">
              <CCol md={8} lg={6}>
                <CFormInput
                  label={<strong className="text-muted">New Project Type</strong>}
                  placeholder="Enter project type name (e.g., Web App, Marketing)"
                  value={newTypeName}
                  onChange={(e) => setNewTypeName(e.target.value)}
                  size="lg"
                />
              </CCol>
              <CCol md={4} lg={3}>
                <CButton color="primary" size="lg" onClick={handleAddType} disabled={loading} className="w-100 text-white">
                  {loading ? "Adding..." : "+ Add Project Type"}
                </CButton>
              </CCol>
            </CRow>
          </div>

          {/* List of Types */}
          <div className="table-responsive">
            <CTable hover bordered align="middle" className="mb-0">
              <CTableHead color="light">
                <CTableRow>
                  <CTableHeaderCell className="text-center" style={{ width: "80px" }}>ID</CTableHeaderCell>
                  <CTableHeaderCell>Project Type Name</CTableHeaderCell>
                  <CTableHeaderCell className="text-center" style={{ width: "200px" }}>Actions</CTableHeaderCell>
                </CTableRow>
              </CTableHead>
              <CTableBody>
                {projectTypes.length > 0 ? (
                  projectTypes.map((type) => (
                    <CTableRow key={type.id}>
                      <CTableDataCell className="text-center fw-bold text-secondary">{type.id}</CTableDataCell>
                      <CTableDataCell className="fw-semibold">{type.name}</CTableDataCell>
                      <CTableDataCell className="text-center">
                        <div className="d-flex justify-content-center gap-2">
                           <CButton
                            color="warning"
                            size="sm"
                            className="text-white"
                            onClick={() => openEditModal(type)}
                          >
                            Edit
                          </CButton>
                          <CButton
                            color="danger"
                            size="sm"
                            className="text-white"
                            onClick={() => openDeleteModal(type)}
                          >
                            Delete
                          </CButton>
                        </div>
                      </CTableDataCell>
                    </CTableRow>
                  ))
                ) : (
                  <CTableRow>
                    <CTableDataCell colSpan="3" className="text-center text-muted py-4">
                      No Project Types found. Add one above!
                    </CTableDataCell>
                  </CTableRow>
                )}
              </CTableBody>
            </CTable>
          </div>
        </CCardBody>
      </CCard>

      {/* EDIT MODAL */}
      <CModal visible={editModal} onClose={() => setEditModal(false)} backdrop="static">
        <CModalHeader closeButton>
          <CModalTitle>Edit Project Type</CModalTitle>
        </CModalHeader>
        <CModalBody>
          <CFormInput
            label="Project Type Name"
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
          />
        </CModalBody>
        <CModalFooter>
          <CButton color="secondary" onClick={() => setEditModal(false)}>
            Cancel
          </CButton>
           <CButton color="primary" onClick={handleUpdateType}>
            Update Type
          </CButton>
        </CModalFooter>
      </CModal>

      {/* DELETE CONFIRM MODAL */}
      <CModal visible={deleteModal} onClose={() => setDeleteModal(false)} backdrop="static">
        <CModalHeader closeButton className="bg-danger text-white">
          <CModalTitle>Delete Project Type</CModalTitle>
        </CModalHeader>
        <CModalBody className="p-4">
          <p className="mb-0" style={{ fontSize: "1.1rem" }}>
            Are you sure you want to delete <strong>{deleteItem?.name}</strong>?
          </p>
          <p className="text-danger mt-2 small">
            This action cannot be undone.
          </p>
        </CModalBody>
        <CModalFooter>
          <CButton color="secondary" onClick={() => setDeleteModal(false)}>
            Cancel
          </CButton>
          <CButton color="danger" onClick={confirmDelete}>
            Yes, Delete
          </CButton>
        </CModalFooter>
      </CModal>
    </div>
  );
};

export default ProjectTypeManager;
