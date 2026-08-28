package com.governance.backend.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDate;
import java.time.OffsetDateTime;

@Entity
@Table(
        name = "access_requests",
        schema = "governance"
)
public class AccessRequest {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "access_request_id")
    private Long accessRequestId;

    @Column(
            name = "request_reference",
            length = 50,
            unique = true
    )
    private String requestReference;

    @Column(
            name = "system_id",
            nullable = false
    )
    private Long systemId;

    @Column(
            name = "request_type_id",
            nullable = false
    )
    private Long requestTypeId;

    @Column(
            name = "system_username",
            length = 255
    )
    private String systemUsername;

    @Column(
            name = "user_full_name",
            nullable = false,
            length = 200
    )
    private String userFullName;

    @Column(
            name = "user_job_title",
            length = 200
    )
    private String userJobTitle;

    @Column(name = "user_department_id")
    private Long userDepartmentId;

    @Column(
            name = "user_type_id",
            nullable = false
    )
    private Long userTypeId;

    @Column(
            name = "access_type_id",
            nullable = false
    )
    private Long accessTypeId;

    @Column(
            name = "scope_code",
            length = 100
    )
    private String scopeCode;

    @Column(name = "environment_id")
    private Long environmentId;

    @Column(
            name = "business_rationale",
            columnDefinition = "TEXT"
    )
    private String businessRationale;

    @Column(name = "access_start_date")
    private LocalDate accessStartDate;

    @Column(name = "access_expiry_date")
    private LocalDate accessExpiryDate;

    @Column(name = "gmp_training_done")
    private Boolean gmpTrainingDone;

    @Column(
            name = "requester_id",
            nullable = false
    )
    private Long requesterId;

    @Column(
            name = "request_status",
            nullable = false,
            length = 30
    )
    private String requestStatus = "DRAFT";

    @Column(name = "submitted_at")
    private OffsetDateTime submittedAt;

    @CreationTimestamp
    @Column(
            name = "created_at",
            nullable = false,
            updatable = false
    )
    private OffsetDateTime createdAt;

    @UpdateTimestamp
    @Column(
            name = "updated_at",
            nullable = false
    )
    private OffsetDateTime updatedAt;


    public AccessRequest() {
    }


    public Long getAccessRequestId() {
        return accessRequestId;
    }

    public void setAccessRequestId(Long accessRequestId) {
        this.accessRequestId = accessRequestId;
    }


    public String getRequestReference() {
        return requestReference;
    }

    public void setRequestReference(String requestReference) {
        this.requestReference = requestReference;
    }


    public Long getSystemId() {
        return systemId;
    }

    public void setSystemId(Long systemId) {
        this.systemId = systemId;
    }


    public Long getRequestTypeId() {
        return requestTypeId;
    }

    public void setRequestTypeId(Long requestTypeId) {
        this.requestTypeId = requestTypeId;
    }


    public String getSystemUsername() {
        return systemUsername;
    }

    public void setSystemUsername(String systemUsername) {
        this.systemUsername = systemUsername;
    }


    public String getUserFullName() {
        return userFullName;
    }

    public void setUserFullName(String userFullName) {
        this.userFullName = userFullName;
    }


    public String getUserJobTitle() {
        return userJobTitle;
    }

    public void setUserJobTitle(String userJobTitle) {
        this.userJobTitle = userJobTitle;
    }


    public Long getUserDepartmentId() {
        return userDepartmentId;
    }

    public void setUserDepartmentId(Long userDepartmentId) {
        this.userDepartmentId = userDepartmentId;
    }


    public Long getUserTypeId() {
        return userTypeId;
    }

    public void setUserTypeId(Long userTypeId) {
        this.userTypeId = userTypeId;
    }


    public Long getAccessTypeId() {
        return accessTypeId;
    }

    public void setAccessTypeId(Long accessTypeId) {
        this.accessTypeId = accessTypeId;
    }


    public String getScopeCode() {
        return scopeCode;
    }

    public void setScopeCode(String scopeCode) {
        this.scopeCode = scopeCode;
    }


    public Long getEnvironmentId() {
        return environmentId;
    }

    public void setEnvironmentId(Long environmentId) {
        this.environmentId = environmentId;
    }


    public String getBusinessRationale() {
        return businessRationale;
    }

    public void setBusinessRationale(String businessRationale) {
        this.businessRationale = businessRationale;
    }


    public LocalDate getAccessStartDate() {
        return accessStartDate;
    }

    public void setAccessStartDate(LocalDate accessStartDate) {
        this.accessStartDate = accessStartDate;
    }


    public LocalDate getAccessExpiryDate() {
        return accessExpiryDate;
    }

    public void setAccessExpiryDate(LocalDate accessExpiryDate) {
        this.accessExpiryDate = accessExpiryDate;
    }


    public Boolean getGmpTrainingDone() {
        return gmpTrainingDone;
    }

    public void setGmpTrainingDone(Boolean gmpTrainingDone) {
        this.gmpTrainingDone = gmpTrainingDone;
    }


    public Long getRequesterId() {
        return requesterId;
    }

    public void setRequesterId(Long requesterId) {
        this.requesterId = requesterId;
    }


    public String getRequestStatus() {
        return requestStatus;
    }

    public void setRequestStatus(String requestStatus) {
        this.requestStatus = requestStatus;
    }


    public OffsetDateTime getSubmittedAt() {
        return submittedAt;
    }

    public void setSubmittedAt(OffsetDateTime submittedAt) {
        this.submittedAt = submittedAt;
    }


    public OffsetDateTime getCreatedAt() {
        return createdAt;
    }


    public OffsetDateTime getUpdatedAt() {
        return updatedAt;
    }
}