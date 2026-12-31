import AuthShell from "../components/AuthShell";
import LoginForm from "../components/LoginForm";

export default function LoginPage() {
  return (
    <AuthShell
      badge="Travio Auth Hub"
      heading="Welcome Back to Travio"
      subheading="Log in to access your monitored routes, saved safe corridors, and traveler hazard alerts."
      panelLabel="Traveler Portal"
      panelTitle="Predictive Safety for Every Mile"
      panelDescription="Real-time geofenced routing, micro-hazard warnings, and trusted civil incident feeds calibrated for high-altitude passes and urban corridors."
      panelTag="Safe Passage"
    >
      <LoginForm />
    </AuthShell>
  );
}