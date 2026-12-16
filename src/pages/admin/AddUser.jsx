import TraineeForm from "../../components/shared/TraineeForm";
import { createBioData } from "../../utils/api.js";

export default function AddUser() {
  const saveTrainee = async (payload) => {
    const { data } = await createBioData(payload);
    alert(`Trainee verified. Registration number: ${data.registrationNumber}`);
  };

  return (
    <div className="form-page bio-form-page">
      <div className="bio-form-header">
        <h2>BIO - DATA</h2>
        <p>RPSF / TC / GKP</p>
      </div>
      <TraineeForm onSubmit={saveTrainee} />
    </div>
  );
}
