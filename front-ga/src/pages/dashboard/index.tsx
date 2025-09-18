import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import DashboardModule from "@/modules/Dashboard/DashboardModule";
import api from "@/common/lib/api";

const Dashboard = () => {
  const [user, setUser] = useState<any>(null);
  const router = useRouter();
  
  useEffect(() => {
    const fetchProfile = async () => {
    const token = localStorage.getItem("token");

    const res = await api.get("/users", {
      headers: {
         "Content-Type": "application/json",
          Authorization: token ? `Bearer ${token}` : "", 
        },
    });

    if (res.status === 401) return router.push('/login');

    const data = res.data;
    setUser(data);
    };
    fetchProfile();
  }, [router]);

  if (!user) return <div>Cargando...</div>;

  return (
    <DashboardModule />
  )
}

export default Dashboard;