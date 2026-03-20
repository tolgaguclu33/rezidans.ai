import { redirect } from "next/navigation";

export default function Home() {
  // Kullanıcı panel.rezidans.ai adresine girdiğinde 
  // hiçbir şey görmeden anında login sayfasına yönlendirilir.
  redirect("/login");
}