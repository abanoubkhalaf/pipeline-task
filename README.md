# AI Pipeline Builder

A React-based visual tool for building and executing AI pipelines using ReactFlow.

## Features
- **Visual Editor**: Drag-and-drop nodes to create complex AI workflows.
- **Node Palette**: Choose from various node types (Input, Process, Output).
- **Execution Engine**: Run the pipeline and see real-time updates on each node.
- **Dockerized**: Easy to deploy and run in a containerized environment.

## Design Write-Up

### Architecture
The application is built with **React** and **TypeScript**, leveraging **ReactFlow** for the core graph interaction logic. This choice ensures a robust and performant foundation for node-based interfaces.

- **State Management**: The pipeline state (nodes and edges) is managed using React state within the `PipelineEditor` component. This provides a single source of truth for the graph structure.
- **Node Execution**: The execution logic is decoupled from the UI components. It resides in `src/utils/executePipeline.ts`, which traverses the graph and simulates processing for each node. This separation of concerns makes the execution engine more testable and maintainable.
- **Custom Nodes**: Each node category (Input, Process, Output) has its own custom React component, allowing for a tailored UI and behavior for different types of pipeline elements.

### UI/UX Decisions
- **Minimalist Design**: A clean, distraction-free interface focused on the canvas.
- **Feedback Loops**: Nodes change state (e.g., "Executing", "Completed") to provide immediate visual feedback during pipeline runs.
- **Glassmorphism & Gradients**: Subtle modern aesthetics used in the node palette and UI elements for a premium feel.

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- Docker (optional, for containerized execution)

### Local Development
1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd ai-pipeline
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:5173`.

### Docker Setup
1. Build the Docker image:
   ```bash
   docker build -t ai-pipeline .
   ```
2. Run the container:
   ```bash
   docker run -p 8080:80 ai-pipeline
   ```
   The app will be accessible at `http://localhost:8080`.

## Scripts
- `npm run dev`: Start Vite development server.
- `npm run build`: Build the production application.
- `npm run preview`: Preview the production build locally.
- `npm run lint`: Run ESLint to check for code quality.

