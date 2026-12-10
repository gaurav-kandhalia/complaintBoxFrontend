import ComplaintForm from '../components/ComplaintForm';

function SubmitPage() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="mb-4 text-lg font-semibold text-slate-900">
        Submit a Classroom Complaint
      </h3>
      <ComplaintForm />
    </div>
  );
}

export default SubmitPage;