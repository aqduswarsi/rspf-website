export default function PanInput({ value, onChange, label = "PAN" }) {
  return (
    <>
      <label htmlFor="panNumber">{label} *</label>
      <input
        id="panNumber"
        name="panNumber"
        value={value || ""}
        onChange={(event) => onChange(event.target.value.trim().toUpperCase())}
        pattern="[A-Z]{5}[0-9]{4}[A-Z]"
        placeholder="ABCDE1234F"
        title="Enter PAN in the format AAAAA9999A"
        required
      />
    </>
  );
}
