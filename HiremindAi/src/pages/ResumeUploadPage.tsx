import { useState, type ChangeEvent, type FormEvent } from "react";
import { Check, FileText, UploadCloud } from "lucide-react";
import { Link } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";

const maxFileSize = 10 * 1024 * 1024;
const allowedExtensions = [".pdf", ".doc", ".docx"];

function formatFileSize(size: number) {
  return size < 1024 * 1024
    ? `${Math.max(1, Math.round(size / 1024))} KB`
    : `${(size / (1024 * 1024)).toFixed(1)} MB`;
}

function ResumeUploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState("");
  const [complete, setComplete] = useState(false);

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const selectedFile = event.target.files?.[0];
    setComplete(false);
    if (!selectedFile) return;

    const extension = selectedFile.name.slice(selectedFile.name.lastIndexOf(".")).toLowerCase();
    if (!allowedExtensions.includes(extension)) {
      setFile(null);
      setError("Choose a PDF, DOC, or DOCX file.");
      event.target.value = "";
      return;
    }
    if (selectedFile.size > maxFileSize) {
      setFile(null);
      setError("Your resume must be 10 MB or smaller.");
      event.target.value = "";
      return;
    }

    setError("");
    setFile(selectedFile);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!file) {
      setError("Select a resume file before continuing.");
      return;
    }
    setError("");
    setComplete(true);
  }

  return (
    <AuthLayout cardClassName="upload-card">
      <span className="eyebrow">Your career profile</span>
      <h1>Welcome to HireMind</h1>
      <p className="auth-subtitle">Add your resume to get your workspace started. Your file stays on this device in this demo.</p>
      <div className="upload-heading">
        <span className="upload-heading-icon"><FileText aria-hidden="true" /></span>
        <div>
          <strong>Upload your resume</strong>
          <p>PDF, DOC, or DOCX · 10 MB maximum</p>
        </div>
      </div>
      <form onSubmit={handleSubmit}>
        <label className={`dropzone ${file ? "has-file" : ""}`} htmlFor="resume-file">
          <input
            id="resume-file"
            name="resume"
            type="file"
            accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            onChange={handleFileChange}
          />
          <span className="dropzone-icon"><UploadCloud aria-hidden="true" /></span>
          <strong>{file ? "Choose another file" : "Choose a file"}</strong>
          <span>Browse your device for a resume</span>
          {file && (
            <span className="upload-file">
              <span className="upload-file-name">{file.name}</span>
              <span className="upload-file-size">{formatFileSize(file.size)}</span>
            </span>
          )}
        </label>
        {error && <p className="form-error" role="alert">{error}</p>}
        <div className="upload-meta">
          <span><Check aria-hidden="true" /> PDF, DOC, DOCX</span>
          <span>Maximum 10 MB</span>
        </div>
        {complete ? (
          <div className="upload-complete" role="status">
            Resume selected. This frontend demo does not upload or store your file.
          </div>
        ) : (
          <button className="button full-width" type="submit">Continue</button>
        )}
      </form>
      <p className="auth-footnote"><Link className="text-link" to="/">Return to home</Link></p>
    </AuthLayout>
  );
}

export default ResumeUploadPage;
