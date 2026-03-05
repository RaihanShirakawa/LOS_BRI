# LOS MVP - Architecture Diagrams

This directory contains comprehensive architecture diagrams for the Loan Origination System (LOS) MVP application.

## Diagrams Overview

### 1. System Architecture (`01_system_architecture.jpg`)
**Purpose:** High-level overview of the entire system architecture

**Shows:**
- Browser layer (React 18 + Vite + Redux Toolkit)
- Presentation layer (Login, Dashboard, Protected Routes)
- Business logic layer (6 services + Redux Store)
- Data storage layer (JSON files)
- Data flow between layers

**Use Case:** Understanding the overall system structure and how different layers interact

---

### 2. Data Flow Diagram (`02_data_flow.jpg`)
**Purpose:** Detailed view of data flow through the application

**Shows:**
- User interactions and workflows
- 9-step process flow from login to audit logging
- Service interactions (Auth, Data, File, Agent, Memo, Audit)
- Data storage operations
- Bidirectional data flows

**Use Case:** Understanding how data moves through the system during loan application processing

---

### 3. Component Hierarchy (`03_component_hierarchy.jpg`)
**Purpose:** React component structure and relationships

**Shows:**
- App.jsx as root component
- React Router configuration
- Page components (Login, Dashboard, Protected Routes)
- Redux Store integration
- Service layer connections
- Utility functions
- Data layer access

**Use Case:** Understanding the React component architecture and dependencies

---

### 4. Technology Stack (`04_technology_stack.jpg`)
**Purpose:** Complete technology stack breakdown

**Shows:**
- **Frontend:** React 18, Vite, Redux Toolkit, React Router v6, Axios
- **State Management:** Redux Store, Auth Slice, Application Slice
- **Services:** Auth, Data, File, Agent, Memo, Audit
- **Business Logic:** Financial calculations, Risk assessment, DSCR analysis, Collateral valuation
- **Data Storage:** 6 JSON files (users, applications, documents, analyses, decisions, audit_logs)
- **Development Tools:** Vite Dev Server, ESLint, HMR, npm/Node.js, Git

**Use Case:** Quick reference for all technologies used in the project

---

### 5. Workflow Diagram (`05_workflow.jpg`)
**Purpose:** Loan application workflow and approval process

**Shows:**
- 9-step workflow from application creation to final approval
- Role-based actions (RM, Analyst, Approver, System)
- Status transitions (Draft → Submitted → In Review → Approved/Rejected)
- Decision points and feedback loops
- Audit logging integration

**Roles:**
- **RM (Relationship Manager):** Creates applications, uploads documents, submits for review
- **Analyst:** Performs risk assessment, generates credit memo
- **Approver:** Reviews and makes final approval decision
- **System:** Automated agent analysis and audit logging

**Use Case:** Understanding the complete loan origination workflow and role responsibilities

---

## How to Use These Diagrams

### For Developers
- Use **System Architecture** to understand the overall structure
- Refer to **Component Hierarchy** when adding new features
- Check **Data Flow** when debugging data-related issues
- Review **Technology Stack** for dependency information

### For Business Stakeholders
- Use **Workflow Diagram** to understand the loan approval process
- Refer to **Data Flow** to see how information moves through the system

### For New Team Members
- Start with **System Architecture** for the big picture
- Move to **Workflow Diagram** to understand business processes
- Study **Component Hierarchy** to understand code organization
- Review **Technology Stack** to understand technical requirements

---

## Diagram Generation

These diagrams were generated using Python with matplotlib. To regenerate:

```bash
cd Demo_BRI
python3 generate_architecture_diagrams.py
```

**Requirements:**
- Python 3.x
- matplotlib
- numpy

**Install dependencies:**
```bash
pip install matplotlib numpy
```

---

## Diagram Specifications

- **Format:** JPG
- **Resolution:** 300 DPI (high quality for printing)
- **Dimensions:** 
  - System Architecture: 16x12 inches
  - Data Flow: 16x12 inches
  - Component Hierarchy: 16x12 inches
  - Technology Stack: 14x10 inches
  - Workflow: 16x10 inches

---

## Color Coding

Each diagram uses consistent color coding:

- **Blue (#2196F3):** Client/Browser layer, Frontend technologies
- **Green (#4CAF50):** UI Components, Presentation layer, Approved status
- **Orange (#FF9800):** Services, Business logic, In Review status
- **Purple (#9C27B0):** State management, Redux
- **Cyan (#00BCD4):** File operations, Document handling
- **Red (#F44336):** Data storage, Risk assessment, Rejected status
- **Light Green (#8BC34A):** Approval processes
- **Gray (#607D8B):** System processes, Utilities, Development tools

---

## Version History

- **v1.0** (2026-03-05): Initial creation of all 5 architecture diagrams
  - System Architecture
  - Data Flow
  - Component Hierarchy
  - Technology Stack
  - Workflow Diagram

---

## Related Documentation

- [Main Architecture Documentation](../../../Demo_BRI/LOS_Architecture_Diagrams.md)
- [Application README](../README.md)
- [Requirements Document](../../../Demo_BRI/Requirements.md)
- [QA Test Results](../../../Demo_BRI/LOS_QA_Feature_Checklist_Filled.md)

---

## Contact

For questions about these diagrams or the architecture, please refer to the project documentation or contact the development team.