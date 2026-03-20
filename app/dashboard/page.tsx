"use client"

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { CrmDashboard } from "@/components/ui/crm-dashboard";

export default function DashboardPage() {
  const router = useRouter();
  const [userRole, setUserRole] = useState<"Admin" | "Broker" | null>(null);
  const [companyName, setCompanyName] = useState<string>("Yükleniyor...");
  const [userName, setUserName] = useState<string>("..."); // YENİ: Kullanıcı adı state'i
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserProfile = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      
      if (!session) {
        router.push("/login"); 
        return;
      }

      // Profillerden ad_soyad bilgisini de çekiyoruz
      const { data, error } = await supabase
        .from("profiller")
        .select(`
          rol,
          ad_soyad,
          sirketler (
            sirket_adi
          )
        `)
        .eq("id", session.user.id)
        .single();

      const profilData: any = data;

      if (profilData) {
        // Rol Ayarlaması
        const dbRol = profilData.rol?.toLowerCase() || "";
        if (dbRol === "admin" || dbRol === "yönetici" || dbRol === "yonetici") {
          setUserRole("Admin");
        } else {
          setUserRole("Broker");
        }

        // Şirket Adı Ayarlaması
        if (profilData.sirketler && !Array.isArray(profilData.sirketler) && profilData.sirketler.sirket_adi) {
           setCompanyName(profilData.sirketler.sirket_adi);
        } else {
           setCompanyName("Sistem Paneli"); 
        }

        // Kullanıcı Adı Ayarlaması (Eğer veritabanında ad_soyad boşsa, e-postasının baş kısmını yazdırır)
        if (profilData.ad_soyad) {
          setUserName(profilData.ad_soyad);
        } else {
          const emailPrefix = session.user.email?.split('@')[0] || "Danışman";
          setUserName(emailPrefix);
        }

      } else {
        setUserRole("Broker");
        setCompanyName("Sistem Paneli");
        setUserName(session.user.email?.split('@')[0] || "Kullanıcı");
      }
      
      setLoading(false); 
    };

    fetchUserProfile();
  }, [router]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/login");
  };

  if (loading || !userRole) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900 text-slate-400">
        <div className="flex flex-col items-center gap-4">
          <div className="h-8 w-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
          <p>Kullanıcı yetkileri kontrol ediliyor...</p>
        </div>
      </div>
    );
  }

  return (
    <CrmDashboard 
      role={userRole} 
      companyName={companyName} 
      userName={userName} // YENİ: İsim bilgisini Dashboard'a iletiyoruz
      onLogout={handleLogout} 
    />
  );
}