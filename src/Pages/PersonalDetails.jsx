import React, { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import axiosInstance from "../API/Instance/AxiosInstance";
import {
  createPersonalDetails,
  createOrganisation,
  createInterest,
  createCourse,
  createCertificate,
  createSkill,
  createEducation,
  createProject,
} from "../Redux/Slice/personlDetailsSlice";
import { FiChevronDown, FiChevronUp, FiDownload } from "react-icons/fi";
import html2pdf from "html2pdf.js";

const PersonalDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.personalDetail);

  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  const { register: registerOrg, handleSubmit: handleSubmitOrg, formState: { errors: errorsOrg }, reset: resetOrg } = useForm();
  const { register: registerInterest, handleSubmit: handleSubmitInterest, formState: { errors: errorsInterest }, reset: resetInterest } = useForm();
  const { register: registerCourse, handleSubmit: handleSubmitCourse, formState: { errors: errorsCourse }, reset: resetCourse } = useForm();
  const { register: registerCert, handleSubmit: handleSubmitCert, formState: { errors: errorsCert }, reset: resetCert } = useForm();
  const { register: registerSkill, handleSubmit: handleSubmitSkill, formState: { errors: errorsSkill }, reset: resetSkill } = useForm();
  const { register: registerEducation, handleSubmit: handleSubmitEducation, formState: { errors: errorsEducation }, reset: resetEducation } = useForm();
  const { register: registerProject, handleSubmit: handleSubmitProject, formState: { errors: errorsProject }, reset: resetProject } = useForm();

  const iframeRef = useRef(null);
  const [loadingPreview, setLoadingPreview] = useState(true);

  const onSubmit = (data) => dispatch(createPersonalDetails({ resumeId: id, data }));
  const onSubmitOrganisation = (data) => dispatch(createOrganisation({ resumeId: id, data }));
  const onSubmitInterest = (data) => dispatch(createInterest({ resumeId: id, data }));
  const onSubmitCourse = (data) => dispatch(createCourse({ resumeId: id, data }));
  const onSubmitCertificate = (data) => dispatch(createCertificate({ resumeId: id, data }));
  const onSubmitSkill = (data) => dispatch(createSkill({ resumeId: id, data }));
  const onSubmitEducation = (data) => dispatch(createEducation({ resumeId: id, data }));
  const onSubmitProject = (data) => dispatch(createProject({ resumeId: id, data }));

  const [openSections, setOpenSections] = useState({
    personal: false,
    organisation: false,
    interest: false,
    course: false,
    certificate: false,
    skill: false,
    education: false,
    project: false,
  });

  const toggleSection = (section) => {
    setOpenSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  useEffect(() => {
    const token = localStorage.getItem("access_token");
    setLoadingPreview(true);
    axiosInstance
      .get(`resumes/${id}/preview/`, { headers: { Authorization: `Bearer ${token}` } })
      .then((res) => {
        const doc = iframeRef.current.contentDocument;
        doc.open();
        doc.write(res.data);
        doc.close();
        setLoadingPreview(false);
      })
      .catch(() => setLoadingPreview(false));
  }, [id]);

  const handleDownloadPDF = () => {
    if (!iframeRef.current) return;
    const iframeDoc = iframeRef.current.contentDocument || iframeRef.current.contentWindow.document;

    // Clone body and styles
    const clonedBody = iframeDoc.body.cloneNode(true);
    const container = document.createElement("div");
    container.appendChild(clonedBody);
    const styles = iframeDoc.querySelectorAll("link[rel='stylesheet'], style");
    styles.forEach((style) => container.appendChild(style.cloneNode(true)));

    // Single-page PDF configuration
    html2pdf()
      .from(container)
      .set({
        margin: 0,
        filename: `Resume-${id}.pdf`,
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: { scale: 3, useCORS: true },
        jsPDF: { unit: "pt", format: [iframeDoc.body.scrollWidth, iframeDoc.body.scrollHeight], orientation: "portrait" },
        pagebreak: { mode: ["avoid-all", "css", "legacy"] },
      })
      .save();
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-full mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">Edit Resume — All Sections</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1 bg-white p-6 rounded-2xl shadow space-y-4 overflow-y-auto max-h-[90vh]">

            {/* PERSONAL DETAILS */}
            <CollapsibleSection
              title="Personal Details"
              isOpen={openSections.personal}
              onToggle={() => toggleSection("personal")}
            >
              <FormSection
                onSubmit={handleSubmit(onSubmit)}
                loading={loading}
                reset={reset}
                fields={[
                  { label: "Full Name", name: "full_name", required: true },
                  { label: "Professional Title", name: "professional_title", required: true },
                  { label: "Email", name: "email", type: "email", required: true },
                  { label: "Phone", name: "phone", required: true },
                  { label: "Location", name: "location", required: true },
                  { label: "LinkedIn", name: "linkedin" },
                  { label: "Website", name: "website" },
                  { label: "Nationality", name: "nationality" },
                  { label: "Date of Birth", name: "date_of_birth", type: "date" },
                ]}
                register={register}
                errors={errors}
              />
            </CollapsibleSection>

            {/* ORGANISATION */}
            <CollapsibleSection
              title="Organisations"
              isOpen={openSections.organisation}
              onToggle={() => toggleSection("organisation")}
            >
              <FormSection
                onSubmit={handleSubmitOrg(onSubmitOrganisation)}
                loading={loading}
                reset={resetOrg}
                fields={[
                  { label: "Name", name: "name", required: true },
                  { label: "Position", name: "position", required: true },
                  { label: "Start Date", name: "start_date", type: "date", required: true },
                  { label: "End Date", name: "end_date", type: "date", required: true },
                  { label: "Location", name: "location", required: true },
                  { label: "Description", name: "description", textarea: true, required: true },
                ]}
                register={registerOrg}
                errors={errorsOrg}
              />
            </CollapsibleSection>

            {/* INTERESTS */}
            <CollapsibleSection
              title="Interests"
              isOpen={openSections.interest}
              onToggle={() => toggleSection("interest")}
            >
              <FormSection
                onSubmit={handleSubmitInterest(onSubmitInterest)}
                loading={loading}
                reset={resetInterest}
                fields={[
                  { label: "Name", name: "name", required: true },
                  { label: "Additional Info", name: "additional_info", required: true },
                  { label: "Link", name: "link" },
                ]}
                register={registerInterest}
                errors={errorsInterest}
              />
            </CollapsibleSection>

            {/* COURSES */}
            <CollapsibleSection
              title="Courses"
              isOpen={openSections.course}
              onToggle={() => toggleSection("course")}
            >
              <FormSection
                onSubmit={handleSubmitCourse(onSubmitCourse)}
                loading={loading}
                reset={resetCourse}
                fields={[
                  { label: "Title", name: "title", required: true },
                  { label: "Institution", name: "institution", required: true },
                  { label: "Start Date", name: "start_date", type: "date", required: true },
                  { label: "End Date", name: "end_date", type: "date", required: true },
                  { label: "Location", name: "location" },
                  { label: "Description", name: "description", textarea: true },
                  { label: "Link", name: "link" },
                ]}
                register={registerCourse}
                errors={errorsCourse}
              />
            </CollapsibleSection>

            {/* CERTIFICATES */}
            <CollapsibleSection
              title="Certificates"
              isOpen={openSections.certificate}
              onToggle={() => toggleSection("certificate")}
            >
              <FormSection
                onSubmit={handleSubmitCert(onSubmitCertificate)}
                loading={loading}
                reset={resetCert}
                fields={[
                  { label: "Name", name: "name", required: true },
                  { label: "Additional Info", name: "additional_info", required: true },
                  { label: "Link", name: "link" },
                ]}
                register={registerCert}
                errors={errorsCert}
              />
            </CollapsibleSection>

            {/* SKILLS */}
            <CollapsibleSection
              title="Skills"
              isOpen={openSections.skill}
              onToggle={() => toggleSection("skill")}
            >
              <FormSection
                onSubmit={handleSubmitSkill(onSubmitSkill)}
                loading={loading}
                reset={resetSkill}
                fields={[
                  { label: "Skill", name: "skill", required: true },
                  { label: "Info", name: "info", required: true },
                  { 
                    label: "Level", 
                    name: "level", 
                    required: true,
                    type: "select",
                    options: ["Expert", "Proficient", "Competent", "Amateur", "Beginner"],
                  },
                ]}
                register={registerSkill}
                errors={errorsSkill}
              />
            </CollapsibleSection>

            {/* EDUCATION */}
            <CollapsibleSection
              title="Educations"
              isOpen={openSections.education}
              onToggle={() => toggleSection("education")}
            >
              <FormSection
                onSubmit={handleSubmitEducation(onSubmitEducation)}
                loading={loading}
                reset={resetEducation}
                fields={[
                  { label: "Degree", name: "degree", required: true },
                  { label: "School / University", name: "school", required: true },
                  { label: "Start Date", name: "start_date", type: "date", required: true },
                  { label: "End Date", name: "end_date", type: "date", required: true },
                  { label: "Location", name: "location" },
                  { label: "Description", name: "description", textarea: true },
                ]}
                register={registerEducation}
                errors={errorsEducation}
              />
            </CollapsibleSection>

            {/* PROJECTS */}
            <CollapsibleSection
              title="Projects"
              isOpen={openSections.project}
              onToggle={() => toggleSection("project")}
            >
              <FormSection
                onSubmit={handleSubmitProject(onSubmitProject)}
                loading={loading}
                reset={resetProject}
                fields={[
                  { label: "Project Name", name: "name", required: true },
                  { label: "Description", name: "description", textarea: true, required: true },
                  { label: "Start Date", name: "start_date", type: "date", required: true },
                  { label: "End Date", name: "end_date", type: "date", required: true },
                ]}
                register={registerProject}
                errors={errorsProject}
              />
            </CollapsibleSection>

          </div>

          {/* RIGHT PREVIEW */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b">
              <h3 className="font-semibold">Instant Preview</h3>
              <div className="flex items-center space-x-3">
                <p className="text-sm text-gray-500">Refreshes automatically</p>
                <button
                  onClick={handleDownloadPDF}
                  className="flex items-center px-3 py-1 rounded-md bg-gradient-to-r from-pink-500 to-orange-400 text-white hover:opacity-90"
                >
                  <FiDownload className="mr-1" /> Download PDF
                </button>
              </div>
            </div>
            {loadingPreview ? (
              <div className="flex items-center justify-center h-[80vh] text-gray-500">
                Loading resume preview...
              </div>
            ) : (
              <iframe ref={iframeRef} title="Resume Preview" className="w-full h-[80vh] border-none bg-white rounded-b-2xl" />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const CollapsibleSection = ({ title, isOpen, onToggle, children }) => (
  <div className="border-t first:border-0 first:pt-0">
    <button
      type="button"
      onClick={onToggle}
      className="w-full flex justify-between items-center py-3 text-left font-semibold text-gray-700 hover:text-pink-500"
    >
      {title}
      {isOpen ? <FiChevronUp className="ml-2" /> : <FiChevronDown className="ml-2" />}
    </button>
    {isOpen && <div className="pt-2">{children}</div>}
  </div>
);

const FormSection = ({ onSubmit, loading, reset, fields, register, errors }) => (
  <form onSubmit={onSubmit} className="space-y-4">
    {fields.map((f) => (
      <div key={f.name}>
        <label className="block text-sm font-medium mb-1">{f.label}</label>
        {f.textarea ? (
          <textarea
            {...register(f.name, f.required ? { required: true } : {})}
            rows="3"
            className={`w-full rounded-md border p-2 focus:ring-2 focus:ring-pink-200 ${
              errors[f.name] ? "border-red-400" : "border-gray-200"
            }`}
          ></textarea>
        ) : f.type === "select" ? (
          <select
            {...register(f.name, f.required ? { required: true } : {})}
            className={`w-full rounded-md border p-2 focus:ring-2 focus:ring-pink-200 ${
              errors[f.name] ? "border-red-400" : "border-gray-200"
            }`}
          >
            <option value="">Select {f.label}</option>
            {f.options.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        ) : (
          <input
            type={f.type || "text"}
            {...register(f.name, f.required ? { required: true } : {})}
            className={`w-full rounded-md border p-2 focus:ring-2 focus:ring-pink-200 ${
              errors[f.name] ? "border-red-400" : "border-gray-200"
            }`}
          />
        )}
        {errors[f.name] && (
          <p className="text-red-500 text-sm mt-1">{f.label} is required</p>
        )}
      </div>
    ))}
    <div className="flex items-center space-x-3 pt-2">
      <button
        type="submit"
        disabled={loading}
        className="px-4 py-2 rounded-md bg-gradient-to-r from-pink-500 to-orange-400 text-white font-semibold hover:opacity-95"
      >
        {loading ? "Saving..." : "Save"}
      </button>
      <button
        type="button"
        onClick={() => reset()}
        className="px-4 py-2 rounded-md border bg-white"
      >
        Reset
      </button>
    </div>
  </form>
);

export default PersonalDetails;