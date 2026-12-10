import ComplaintForm from '../components/ComplaintForm';

function SubmitPage() {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 sm:p-8 backdrop-blur-xl shadow-2xl">
      <h3 className="mb-5 text-lg font-semibold text-white">
        Submit a Classroom Complaint
      </h3>
      <ComplaintForm />
    </div>
  );
}

export default SubmitPage;