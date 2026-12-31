import AuthShell from "../components/AuthShell";
import RegisterForm from "../components/RegisterForm";

export default function RegisterPage() {
  return (
    <AuthShell
      heading="Create your Travio account"
      subheading="Start planning safer journeys with real-time hazard intelligence."
      panelLabel="Traveler Portal"
      panelTitle="Join Travio's Safe Mobility Network"
      panelDescription="Empowering expeditions, daily mountain transits, and urban corridors with community-validated spatial intelligence."
      panelTag="Network Active"
    >
      <RegisterForm />
    </AuthShell>
  );
}