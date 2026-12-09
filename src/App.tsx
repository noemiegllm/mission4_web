import "./App.css";
import { ContestForm } from "./components/contestForm";
import { SubmissionsList } from "./components/submissionList";

function App() {
  return (
    <>
      <header className="contest-banner">
        <h1>Open Call Photo Contest</h1>
        <p className="contest-subtitle">Submit your photograph to the competition</p>
      </header>

      <main className="app-container">
        <section className="card">
          <h2>Registration</h2>
          <ContestForm />
        </section>
        <section className="card">
          <SubmissionsList />
        </section>
      </main>
    </>
  );
}

export default App;