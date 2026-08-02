const ReadMe = () => {
  return (
    <div className="about-page">
      <h2 className="about-subtitle">
        Six Requirements and How This App Meets Them
      </h2>

      <p className="about-copy">
        <strong>1) Task Management Features</strong>
        <br />
        <strong>Where:</strong> Dashboard Page, New Task Page, Edit Task Page,
        and Task Context Provider.
        <br />
        <strong>How:</strong> The application provides full CRUD functionality,
        allowing users to create, view, update, and delete tasks. Task data is
        stored in a shared Context API state using React hooks such as{" "}
        <code>useState()</code> and <code>createContext()</code>, ensuring
        updates are reflected across all pages. Functions such as{" "}
        <code>addTask()</code>, <code>updateTask()</code>, and{" "}
        <code>deleteTask()</code> manage task data centrally.
        <br />
        <strong>Why:</strong> Using Context API eliminates prop drilling,
        improves maintainability, and keeps task data synchronized throughout
        the application.
      </p>

      <p className="about-copy">
        <strong>2) Task Details Display</strong>
        <br />
        <strong>Where:</strong> Task Details Page and React Router routes.
        <br />
        <strong>How:</strong> When a user selects a task from the dashboard,
        React Router navigates to a dedicated details page. The{" "}
        <code>useParams()</code> hook retrieves the task ID from the URL, and
        the corresponding task is located from global state and displayed with
        its title, description, status, due date, and additional metadata.
        <br />
        <strong>Why:</strong> A separate details page improves usability by
        presenting complete task information without cluttering the dashboard.
      </p>

      <p className="about-copy">
        <strong>3) Task Creation and Editing Pages</strong>
        <br />
        <strong>Where:</strong> Create Task Page, Edit Task Page, and reusable{" "}
        <code>TaskForm</code> component.
        <br />
        <strong>How:</strong> A single reusable form component handles both task
        creation and editing. TypeScript interfaces define the expected props
        and task structure, while form state is managed using React hooks. The
        form dynamically switches behavior depending on whether a user is
        creating a new task or editing an existing one.
        <br />
        <strong>Why:</strong> Reusing the same component reduces duplicate code,
        improves consistency, and simplifies future maintenance.
      </p>

      <p className="about-copy">
        <strong>4) Authentication and Authorization</strong>
        <br />
        <strong>Where:</strong> Login Page, Register Page, Auth0 configuration,
        and Protected Routes.
        <br />
        <strong>How:</strong> Auth0 manages user authentication and user
        sessions. The application uses the <code>useAuth0()</code> hook to
        access authentication data and determine whether a user is logged in.
        Protected route components redirect unauthenticated users away from
        private pages such as Dashboard, New Task, and Messages.
        <br />
        <strong>Why:</strong> Auth0 provides a secure, industry-standard
        authentication solution without requiring custom password management.
      </p>

      <p className="about-copy">
        <strong>5) TypeScript Integration</strong>
        <br />
        <strong>Where:</strong> Interfaces, component props, Context API, hooks,
        and validation logic.
        <br />
        <strong>How:</strong> TypeScript is used throughout the application to
        define data models and ensure type safety. Interfaces such as{" "}
        <code>Task</code>, <code>Message</code>, and{" "}
        <code>TaskContextType</code> define the expected structure of
        application data. Component props, state variables, and context values
        all use TypeScript types for compile-time error checking.
        <br />
        <strong>Why:</strong> TypeScript improves reliability, readability, and
        maintainability while reducing the likelihood of runtime errors.
      </p>

      <p className="about-copy">
        <strong>6) State Management, Validation, and Error Handling</strong>
        <br />
        <strong>Where:</strong> Context API, custom hooks, form components, and
        localStorage integration.
        <br />
        <strong>How:</strong> Global task state is managed through Context API
        and accessed using typed custom hooks. Form validation checks user input
        before submission and displays meaningful error messages when validation
        fails. Application data and messages are stored in{" "}
        <code>localStorage</code> using <code>JSON.stringify()</code> and
        retrieved using <code>JSON.parse()</code> to maintain persistence
        between browser sessions.
        <br />
        <strong>Why:</strong> Centralized state management improves consistency,
        validation improves data quality, and localStorage provides a simple
        persistence solution without requiring a backend database.
      </p>

      <h2 className="about-subtitle">Conclusion</h2>

      <p className="about-copy">
        This application satisfies all six project requirements through the use
        of <strong>React, TypeScript, Context API, Auth0, form validation,
        and client-side persistence</strong>. TypeScript interfaces provide
        strong typing, Context API manages global data, Auth0 secures protected
        routes, and reusable components improve maintainability while delivering
        a consistent user experience.
      </p>
    </div>
  );
};

export default ReadMe;