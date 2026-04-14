import { useAuth } from "../../contexts/AuthContext";

export default function Home() {
  const { user } = useAuth();
  return <div></div>;
}
