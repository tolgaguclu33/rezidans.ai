"use client"

import React, { useState, useMemo, useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import { supabase } from "@/lib/supabase"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea" 
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Calendar } from "@/components/ui/calendar"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

import {
  TrendingUp,
  Bot,
  Flame,
  DollarSign,
  MessageSquare,
  Clock,
  StickyNote,
  CheckCircle2,
  X,
  LogOut,
  CalendarDays,
  UserCheck,
  UserMinus,
  Power,     
  BotOff,     
  FileText, 
  Check, 
  Star,
  Building,
  Home,
  MapPin,
  Key,
  Plus,
  Trash2,
  Users,
  Search,
  UploadCloud,
  ImageIcon,
  RefreshCw,
  Trophy,
  Download,
  BarChart2,
  Eye,
  Globe,
  LayoutDashboard,
  Database,
  UserCog,
  CalendarCheck,
  Activity,
  Archive,
  BellRing
} from "lucide-react"

import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Legend, Tooltip as RechartsTooltip } from "recharts"
import type { DateRange } from "react-day-picker"

// --- TYPES ---

type StatusType = "Hazır" | "Ilık" | "Soğuk" | "Kayıp" | "Nötr"
type PhotoStatusType = "Var" | "İstendi" | "Yok"
type TabType = "CRM" | "PORTFOY" | "ANALIZ" | "AI_ANALIZ" | "ARSIV"
type LanguageType = "TR" | "EN"

interface ClientLead {
  id: number
  status: StatusType
  name: string
  phone: string
  country: string
  countryFlag: string
  photoStatus: PhotoStatusType
  aiSummary: string
  language: string
  lastTouch: string
  lastTouchType: string
  thumbnail: string | null
  date: Date
  lossReason?: string
  aiActive: boolean 
  transactionType: string 
  appointmentDate: string | null 
  appointmentStatus: string 
  patientComment: string | null 
  operationType: string[] 
  operationDate: string | null 
  qualityScore: number 
  brokerId: number 
  source: string
  paymentMethod: string
  urgency: string
  archived?: boolean
}

interface PropertyListing {
  id: number
  title: string
  type: "Daire" | "Villa" | "Arsa" | "Ticari"
  status: "Satılık" | "Kiralık" | "Satıldı" | "Kiralandı"
  price: number
  currency: string
  location: string
  isActive: boolean
  brokerName: string
  brokerId: number
  archived: boolean
  ilanNoSahibinden?: string
  ilanNoHepsiEmlak?: string
  ilanNoEmlakjet?: string
  platforms: string[]
  soldPlatform?: string 
  images: string[]
  ilanTarihi: string
  brutM2: string
  netM2: string
  odaSayisi: string
  binaYasi: string
  bulunduguKat: string
  katSayisi: string
  esyaliMi: string
  krediyeUygun: string
  kullanimDurumu: string
  tapuDurumu: string
  takas: string
  notifyAi?: boolean // EKLENDİ: AI Bildirim özelliği
  aiNotifiedCount?: number // EKLENDİ: Bildirim gönderilen kişi sayısı
  aiRespondedCount?: number // EKLENDİ: Bildirimden dönen kişi sayısı
}

interface BrokerStats {
  id: number
  name: string
  username?: string
  password?: string
  role?: string
  sales: number
  rentals: number
  lastAction: string
  lastLogin: string
  saleCommission: number
  rentCommission: number
  rating: number
  totalSalesVolume: number
  totalRentalVolume: number
  recentDeals: { title: string, type: "Satış" | "Kira", price?: string }[]
}

interface DashboardStats {
  total_traffic: number
  traffic_change_percentage: number
  ai_handled_count: number
  pipeline_value: number
  hot_leads: number
}

// --- DİL ÇEVİRİLERİ (DICTIONARY) ---
const translations = {
  TR: {
    adminPanel: "X Gayrimenkul",
    brokerPanel: "X Gayrimenkul Danışmanı Paneli",
    autoPilotOn: "Genel Yapay Zeka Açık",
    systemManual: "Sistem Manuel",
    logout: "Çıkış",
    tabCrm: "Müşteri & Talepler",
    tabPortfoy: "Aktif Portföy",
    tabAnaliz: "Performans & Analiz",
    tabAi: "Yapay Zeka Analizi",
    tabArsiv: "Arşiv",
    searchCrm: "Müşteri, Tel, Kaynak Ara...",
    searchPortfoy: "İlan No, Başlık Ara...",
    uploadExcel: "Excel/Sheets Yükle",
    exportExcel: "Excel'e Aktar",
    newListing: "Yeni İlan Ekle",
    clientDb: "Müşteri Veritabanı",
    activePortfoy: "Aktif İlan / Portföy Yönetimi",
    status: "Durum", score: "Puan", client: "Müşteri & İletişim", source: "Kaynak", payment: "Ödeme Şekli", urgency: "Aciliyet", aiSummary: "Talebin AI Özeti", lastTouch: "Son Etkileşim", result: "Görüşme Sonucu", interested: "İlgilendiği Tür", autopilot: "Yapay Zeka", assigned: "Atanan Danışman", action: "Aksiyon",
    image: "Görsel", listNo: "İlan No", listDate: "İlan Tarihi", transType: "İşlem Türü", pubSites: "Yayınlanan Siteler", titleLoc: "Başlık & Lokasyon", type: "Tip", gross: "Brüt m²", net: "Net m²", rooms: "Oda Sayısı", age: "Bina Yaşı", floor: "Bulunduğu Kat", totalFloors: "Kat Sayısı", furnished: "Eşyalı mı?", credit: "Krediye Uygun", barter: "Takas", usage: "Kullanım Durumu", deed: "Tapu Durumu", price: "Fiyat", broker: "Danışman", actions: "İşlemler",
    loading: "Veriler yükleniyor...",
    noData: "Müşteri kaydı bulunamadı.",
    noListing: "İlan bulunamadı.",
    undo: "Geri Al",
  },
  EN: {
    adminPanel: "X Real Estate Admin Panel",
    brokerPanel: "X Real Estate Agent Panel",
    autoPilotOn: "Global AI On",
    systemManual: "System Manual",
    logout: "Logout",
    tabCrm: "Clients & Leads",
    tabPortfoy: "Active Portfolio",
    tabAnaliz: "Performance & Analysis",
    tabAi: "AI Analysis",
    tabArsiv: "Archive",
    searchCrm: "Search Client, Phone, Source...",
    searchPortfoy: "Search Listing No, Title...",
    uploadExcel: "Upload Excel/Sheets",
    exportExcel: "Export to Excel",
    newListing: "Add New Listing",
    clientDb: "Client Database",
    activePortfoy: "Active Listing / Portfolio Management",
    status: "Status", score: "Score", client: "Client & Contact", source: "Source", payment: "Payment Method", urgency: "Urgency", aiSummary: "AI Request Summary", lastTouch: "Last Interaction", result: "Meeting Result", interested: "Interested Type", autopilot: "AI", assigned: "Assigned Agent", action: "Action",
    image: "Image", listNo: "Listing No", listDate: "Listing Date", transType: "Transaction Type", pubSites: "Published Sites", titleLoc: "Title & Location", type: "Type", gross: "Gross m²", net: "Net m²", rooms: "Rooms", age: "Building Age", floor: "Floor", totalFloors: "Total Floors", furnished: "Furnished?", credit: "Eligible for Credit", barter: "Barter", usage: "Usage Status", deed: "Deed Status", price: "Price", broker: "Agent", actions: "Actions",
    loading: "Loading data...",
    noData: "No client records found.",
    noListing: "No listings found.",
    undo: "Undo",
  }
}

// --- HELPER FUNCTIONS ---
function getStartOfWeek(date: Date): Date {
  const d = new Date(date)
  const day = d.getDay()
  const diff = d.getDate() - day + (day === 0 ? -6 : 1) 
  d.setDate(diff)
  d.setHours(0, 0, 0, 0)
  return d
}

function getEndOfWeek(date: Date): Date {
  const d = getStartOfWeek(date)
  d.setDate(d.getDate() + 6)
  d.setHours(23, 59, 59, 999)
  return d
}

const turkishMonths = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"]

function formatDateTurkish(date: Date): string {
  const day = date.getDate()
  const month = turkishMonths[date.getMonth()]
  return `${day} ${month}`
}

function formatDateRangeTurkish(from: Date | undefined, to: Date | undefined): string {
  if (!from) return "Tarih Seçin"
  if (!to) return formatDateTurkish(from)
  return `${formatDateTurkish(from)} - ${formatDateTurkish(to)}`
}

const statusConfig: Record<StatusType, { label: string; color: string; textColor: string; bgColor: string }> = {
  "Hazır": { label: "Sıcak Alıcı", color: "bg-emerald-400", textColor: "text-emerald-400", bgColor: "bg-emerald-500/20" },
  "Ilık": { label: "Takipte", color: "bg-amber-400", textColor: "text-amber-400", bgColor: "bg-amber-500/20" },
  "Soğuk": { label: "Soğuk", color: "bg-rose-400", textColor: "text-rose-400", bgColor: "bg-rose-500/20" },
  "Kayıp": { label: "Kayıp", color: "bg-slate-400", textColor: "text-slate-400", bgColor: "bg-slate-500/20" },
  "Nötr":  { label: "Yeni/Nötr", color: "bg-blue-400", textColor: "text-blue-400", bgColor: "bg-blue-500/20" },
}

const AVAILABLE_PLATFORMS = ["Sahibinden", "Hepsi Emlak", "Emlakjet"]

const conversionData = [
  { name: "Villa", talep: 45, satis: 18 },
  { name: "Daire", talep: 150, satis: 55 },
  { name: "Arsa", talep: 35, satis: 12 },
  { name: "Ticari", talep: 25, satis: 8 }
]

const platformSpeedData = [
  { name: "Sahibinden", hiz: 14 }, 
  { name: "Hepsi Emlak", hiz: 21 },
  { name: "Emlakjet", hiz: 18 },
]

const leadIntentData = [
  { name: "Alıcı", value: 65, color: "#10b981" },
  { name: "Satıcı", value: 15, color: "#f59e0b" },
  { name: "Kiracı", value: 20, color: "#3b82f6" }
]

const portfolioInterestData = [
  { name: "Kadıköy 3+1 Lüks", views: 245 },
  { name: "Bodrum Yalıkavak", views: 190 },
  { name: "Maslak Plaza", views: 165 },
  { name: "Maltepe Sahil", views: 120 },
]

const recentTransactions = [
  { id: 1, broker: "Ahmet Y.", type: "Satış", property: "Kadıköy Merkez 3+1 Daire", paymentMethod: "Nakit", date: "Bugün 14:30", price: "12.500.000 ₺" },
  { id: 2, broker: "Merve K.", type: "Kiralama", property: "Bodrum Yalıkavak Villa", paymentMethod: "Kredi", date: "Dün 09:15", price: "85.000 ₺" },
  { id: 3, broker: "Ahmet Y.", type: "Satış", property: "Maltepe Sahil 2+1", paymentMethod: "Takas", date: "05 Mart 2026", price: "4.200.000 ₺" },
  { id: 4, broker: "Can B.", type: "Kiralama", property: "Maslak Plaza Ofisi", paymentMethod: "Nakit", date: "04 Mart 2026", price: "150.000 ₺" },
]

interface CrmDashboardProps {
  onLogout: () => void
  role: "Admin" | "Broker"
  companyName?: string
  userName?: string
}

export function CrmDashboard({ onLogout, role, companyName = "X Gayrimenkul", userName = "Kullanıcı" }: CrmDashboardProps) {
  const router = useRouter()
  const [isAuthorized, setIsAuthorized] = useState(false)

  useEffect(() => {
    const checkSession = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      if (!session) {
        router.push('/login')
      } else {
        setIsAuthorized(true)
      }
    }
    checkSession()
  }, [router])

  const [noteText, setNoteText] = useState("")
  const [loading, setLoading] = useState(true)
  const [globalAiActive, setGlobalAiActive] = useState(true)
  
  const [language, setLanguage] = useState<LanguageType>("TR")
  const t = translations[language] 
  
  const excelInputRef = useRef<HTMLInputElement>(null)
  const imageInputRef = useRef<HTMLInputElement>(null)

  const [activeTab, setActiveTab] = useState<TabType>("CRM")
  const [crmSearchTerm, setCrmSearchTerm] = useState("")
  const [portfoySearchTerm, setPortfoySearchTerm] = useState("")

  const [assignBrokerDialogId, setAssignBrokerDialogId] = useState<number | null>(null)
  const [selectedPropertyToAssign, setSelectedPropertyToAssign] = useState<string>("")
  const [viewingDetail, setViewingDetail] = useState<Partial<PropertyListing> | null>(null)

  const [isBrokerManagerOpen, setIsBrokerManagerOpen] = useState(false)
  const [newBroker, setNewBroker] = useState({ name: "", username: "", password: "", role: "Broker" })

  const SIMULATED_BROKER_ID = 1;
  const SIMULATED_BROKER_NAME = "Ahmet Y.";
  
  const [brokers, setBrokers] = useState<BrokerStats[]>([
    { id: 1, name: "Ahmet Y.", username: "ahmety", role: "Broker", sales: 45, rentals: 30, lastAction: "İlan Girdi", lastLogin: "10 dk önce", saleCommission: 50, rentCommission: 50, rating: 5, totalSalesVolume: 450000000, totalRentalVolume: 1200000, recentDeals: [{title: "Kadıköy Merkez 3+1 Daire", type: "Satış", price: "12.500.000 ₺"}, {title: "Maltepe Sahil 2+1", type: "Kira", price: "4.200.000 ₺"}, {title: "Ataşehir Ofis", type: "Kira", price: "65.000 ₺"}, {title: "Bostancı Yalı", type: "Satış", price: "35.000.000 ₺"}] },
    { id: 2, name: "Merve K.", username: "mervek", role: "Broker", sales: 38, rentals: 25, lastAction: "Müşteri Aradı", lastLogin: "1 saat önce", saleCommission: 45, rentCommission: 45, rating: 4, totalSalesVolume: 280000000, totalRentalVolume: 850000, recentDeals: [{title: "Bodrum Yalıkavak Villa", type: "Satış", price: "42.000.000 ₺"}] },
    { id: 3, name: "Can B.", username: "canb", role: "Broker", sales: 12, rentals: 18, lastAction: "Randevu Ekl.", lastLogin: "Dün", saleCommission: 40, rentCommission: 40, rating: 3, totalSalesVolume: 90000000, totalRentalVolume: 420000, recentDeals: [{title: "Maslak Plaza Ofisi", type: "Kira", price: "150.000 ₺"}] },
  ])

  const [isPropertyDialogOpen, setIsPropertyDialogOpen] = useState(false)
  const [currentProp, setCurrentProp] = useState<Partial<PropertyListing>>({})

  const [patients, setPatients] = useState<ClientLead[]>([])
  const [properties, setProperties] = useState<PropertyListing[]>([])

  const [dbStats, setDbStats] = useState<DashboardStats>({
    total_traffic: 0,
    traffic_change_percentage: 0,
    ai_handled_count: 0,
    pipeline_value: 0,
    hot_leads: 0
  })

  const [lossReasons, setLossReasons] = useState<any[]>([])

  const [dateRange, setDateRange] = useState<DateRange | undefined>(() => {
    const now = new Date()
    return { from: getStartOfWeek(now), to: getEndOfWeek(now) }
  })

  // EKLENDİ: Webhook tetikleme fonksiyonu
  const triggerN8NWebhook = async (propertyData: Partial<PropertyListing>) => {
    // n8n Webhook URL'nizi buraya ekleyin
    const webhookUrl = "https://your-n8n-instance.com/webhook/new-property-alert"; 
    
    try {
        const payload = {
            ilan_basligi: propertyData.title,
            bolge: propertyData.location,
            fiyat: `${propertyData.price?.toLocaleString('tr-TR')} ${propertyData.currency}`,
            oda_sayisi: propertyData.odaSayisi,
            danisman_adi: propertyData.brokerName,
            islem_turu: propertyData.status,
            // İlan detay linki vs eklenebilir
        };

        const response = await fetch(webhookUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload)
        });

        if (!response.ok) {
            console.error("Webhook tetiklenemedi:", response.statusText);
        } else {
            console.log("n8n Webhook başarıyla tetiklendi!");
            // Başarılı olduğunda eklenecek mantık (örn: toast bildirimi)
        }
    } catch (error) {
        console.error("Webhook isteği sırasında hata oluştu:", error);
    }
  }


  useEffect(() => {
    async function fetchData() {
      setLoading(true)
      try {
        const { data: systemSettings } = await supabase.from('sistem_ayarlari').select('aktif_mi').eq('ayar_adi', 'GENEL_AI_DURUMU').single()
        if (systemSettings) setGlobalAiActive(systemSettings.aktif_mi)

        const { data: musteriData } = await supabase.from('musteriler').select('*').order('olusturulma_tarihi', { ascending: false })
        if (musteriData) {
          const formattedLeads: ClientLead[] = musteriData.map((item: any) => ({
            id: item.id,
            status: item.durum,
            name: item.ad_soyad,
            phone: item.telefon,
            country: item.ulke_kodu,
            countryFlag: item.ulke_bayragi,
            photoStatus: item.fotograf_durumu,
            aiSummary: item.ai_ozeti,
            language: item.dil,
            lastTouch: new Date(item.son_temas_zamani).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' }),
            lastTouchType: item.son_temas_kaynagi === 'Müşteri' ? 'customer' : item.son_temas_kaynagi === 'AI' ? 'ai' : 'staff',
            thumbnail: item.fotograf_linki,
            date: new Date(item.olusturulma_tarihi),
            lossReason: item.kayip_nedeni,
            aiActive: item.ai_aktif ?? true,
            transactionType: item.islem_tipi || "Satın Alma Talebi",
            appointmentDate: item.randevu_tarihi ? new Date(item.randevu_tarihi).toLocaleString('tr-TR', { day: 'numeric', month: 'short', hour: '2-digit', minute:'2-digit' }) : null,
            appointmentStatus: item.randevu_sonucu || "Bekleniyor",
            patientComment: item.danisan_yorumu,
            operationType: Array.isArray(item.operasyon_tipi) ? item.operasyon_tipi : [],
            operationDate: item.operasyon_tarihi || null,
            qualityScore: item.kalite_puani || 50,
            brokerId: item.broker_id || 1,
            source: item.kaynak || "",
            paymentMethod: item.odeme_yontemi || "Nakit",
            urgency: item.aciliyet || "1-3 Ay (Sıcak)",
            archived: item.archived || false
          }))
          setPatients(formattedLeads)

          const chartData = [
              { name: "Bütçe Uyuşmazlığı", value: 12, color: "#ef4444" },
              { name: "Kredi Çıkmadı", value: 8, color: "#f97316" },
              { name: "Lokasyon Beğenilmedi", value: 5, color: "#eab308" },
              { name: "Başka Ofisten Aldı", value: 3, color: "#6b7280" }
          ]
          setLossReasons(chartData) 
        }

        const { data: ilanlarData } = await supabase.from('ilanlar').select('*').order('ilan_tarihi', { ascending: false })
        if (ilanlarData) {
            const formattedListings: PropertyListing[] = ilanlarData.map((item: any) => ({
                id: item.id,
                ilanNoSahibinden: item.ilan_no_sahibinden || "",
                ilanNoHepsiEmlak: item.ilan_no_hepsi_emlak || "",
                ilanNoEmlakjet: item.ilan_no_emlakjet || "",
                title: item.title,
                type: item.type,
                status: item.status,
                price: item.price,
                currency: item.currency,
                location: item.location,
                isActive: item.is_active,
                brokerName: item.broker_name,
                brokerId: item.broker_id,
                archived: item.archived,
                platforms: item.platforms || [],
                soldPlatform: item.sold_platform || "",
                images: item.images || [],
                ilanTarihi: item.ilan_tarihi,
                brutM2: item.brut_m2,
                netM2: item.net_m2,
                odaSayisi: item.oda_sayisi,
                binaYasi: item.bina_yasi,
                bulunduguKat: item.bulundugu_kat,
                katSayisi: item.kat_sayisi,
                esyaliMi: item.esyali_mi,
                krediyeUygun: item.krediye_uygun,
                kullanimDurumu: item.kullanim_durumu,
                tapuDurumu: item.tapu_durumu,
                takas: item.takas,
                notifyAi: item.notify_ai || false, // EKLENDİ
                aiNotifiedCount: item.ai_notified_count || 0, // EKLENDİ
                aiRespondedCount: item.ai_responded_count || 0 // EKLENDİ
            }))
            setProperties(formattedListings)
        }

        const { data: statData } = await supabase.from('panel_ozeti').select('*').single()
        if (statData) setDbStats(prev => ({ ...prev, traffic_change_percentage: statData.gecen_aya_gore_artis_yuzdesi || 0 }))

      } catch (error) {
         console.error(error)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  const toggleGlobalAi = async () => {
    if (role !== "Admin") return;
    const newState = !globalAiActive
    setGlobalAiActive(newState) 
    await supabase.from('sistem_ayarlari').update({ aktif_mi: newState }).eq('ayar_adi', 'GENEL_AI_DURUMU')
  }

  const togglePatientAi = async (id: number, current: boolean) => {
    setPatients(prev => prev.map(p => p.id === id ? { ...p, aiActive: !current } : p))
  }

  const updatePatientField = (id: number, field: string, value: string) => {
    setPatients(prev => prev.map(p => p.id === id ? { ...p, [field]: value } : p))
  }

  const toggleOperationType = async (id: number, type: string, current: string[]) => {
    const newTypes = current.includes(type) ? current.filter(t => t !== type) : [...current, type]
    setPatients(prev => prev.map(p => p.id === id ? { ...p, operationType: newTypes } : p))
  }

  const updateAppointmentStatus = async (id: number, status: string) => {
    setPatients(prev => prev.map(p => p.id === id ? { ...p, appointmentStatus: status } : p))
  }

  const handleViewDetail = (title: string, type: string = "", price: string = "", broker: string = "", date: string = "") => {
    let prop = properties.find(p => p.title === title || p.ilanNoSahibinden === title || p.ilanNoHepsiEmlak === title || p.ilanNoEmlakjet === title);
    
    if (prop) {
        setViewingDetail(prop);
    } else {
        setViewingDetail({
            ilanNoSahibinden: Math.floor(Math.random() * 90000) + 10000 + "",
            ilanNoHepsiEmlak: "",
            ilanNoEmlakjet: "",
            title,
            status: type === "Satış" ? "Satıldı" : type === "Kira" || type === "Kiralama" ? "Kiralandı" : type as any,
            price: parseInt(price.replace(/\D/g, "")) || 0,
            currency: "₺",
            brokerName: broker || "Bilinmiyor",
            ilanTarihi: date || "Bilinmiyor",
            soldPlatform: "Belirtilmemiş",
            brutM2: "-",
            netM2: "-",
            odaSayisi: "-",
            binaYasi: "-",
            bulunduguKat: "-",
            katSayisi: "-",
            esyaliMi: "-",
            krediyeUygun: "-",
            kullanimDurumu: "-",
            tapuDurumu: "-",
            takas: "-",
            platforms: [],
            images: []
        });
    }
  };

  const handleAddBroker = () => {
    if(!newBroker.name || !newBroker.username || !newBroker.password) return alert("Lütfen isim, kullanıcı adı ve şifre alanlarını doldurun.");
    const newId = Math.max(...brokers.map(b => b.id), 0) + 1;
    setBrokers([...brokers, {
        id: newId,
        name: newBroker.name,
        username: newBroker.username,
        password: newBroker.password,
        role: newBroker.role,
        sales: 0,
        rentals: 0,
        lastAction: "Yeni Eklendi",
        lastLogin: "-",
        saleCommission: 50,
        rentCommission: 50,
        rating: 0,
        totalSalesVolume: 0,
        totalRentalVolume: 0,
        recentDeals: []
    }]);
    setNewBroker({ name: "", username: "", password: "", role: "Broker" });
  }

  const handleRemoveBroker = (id: number) => {
    if(window.confirm("Bu danışmanı sistemden silmek istediğinize emin misiniz? Artık giriş yapamayacak.")) {
        setBrokers(brokers.filter(b => b.id !== id));
    }
  }

  const handleAddProperty = () => {
    setCurrentProp({ 
      ilanNoSahibinden: "",
      ilanNoHepsiEmlak: "",
      ilanNoEmlakjet: "",
      type: "Daire", 
      status: "Satılık", 
      isActive: true, 
      currency: "₺", 
      platforms: [],
      soldPlatform: "",
      images: [],
      ilanTarihi: new Date().toISOString().split('T')[0],
      krediyeUygun: "Evet",
      esyaliMi: "Hayır",
      takas: "Hayır",
      kullanimDurumu: "Boş",
      tapuDurumu: "Kat Mülkiyetli",
      brokerName: role === "Admin" ? "Ofis Portföyü" : SIMULATED_BROKER_NAME,
      brokerId: role === "Admin" ? 0 : SIMULATED_BROKER_ID,
      archived: false,
      notifyAi: false // EKLENDİ
    })
    setIsPropertyDialogOpen(true)
  }

  const handleEditProperty = (prop: PropertyListing) => {
    setCurrentProp(prop)
    setIsPropertyDialogOpen(true)
  }

  const saveProperty = async () => {
    if (!currentProp.title || !currentProp.price) return; 
    
    // Simüle edilmiş n8n isteği (Gerçekte Supabase trigger veya backend yapar)
    if (currentProp.notifyAi && !currentProp.id) { // Sadece yeni ilanlarda tetikle
        await triggerN8NWebhook(currentProp);
        // İstatistikleri simüle et (Gerçekte n8n veritabanını günceller)
        currentProp.aiNotifiedCount = Math.floor(Math.random() * 50) + 10;
        currentProp.aiRespondedCount = 0;
    }

    const dbPayload = {
        ilan_no_sahibinden: currentProp.ilanNoSahibinden,
        ilan_no_hepsi_emlak: currentProp.ilanNoHepsiEmlak,
        ilan_no_emlakjet: currentProp.ilanNoEmlakjet,
        title: currentProp.title,
        type: currentProp.type,
        status: currentProp.status,
        price: currentProp.price,
        currency: currentProp.currency,
        location: currentProp.location,
        is_active: currentProp.isActive,
        broker_name: currentProp.brokerName,
        broker_id: currentProp.brokerId,
        archived: currentProp.archived,
        platforms: currentProp.platforms,
        sold_platform: currentProp.soldPlatform,
        images: currentProp.images,
        ilan_tarihi: currentProp.ilanTarihi,
        brut_m2: currentProp.brutM2,
        net_m2: currentProp.netM2,
        oda_sayisi: currentProp.odaSayisi,
        bina_yasi: currentProp.binaYasi,
        bulundugu_kat: currentProp.bulunduguKat,
        kat_sayisi: currentProp.katSayisi,
        esyali_mi: currentProp.esyaliMi,
        krediye_uygun: currentProp.krediyeUygun,
        kullanim_durumu: currentProp.kullanimDurumu,
        tapu_durumu: currentProp.tapuDurumu,
        takas: currentProp.takas,
        notify_ai: currentProp.notifyAi, // EKLENDİ
        ai_notified_count: currentProp.aiNotifiedCount, // EKLENDİ
        ai_responded_count: currentProp.aiRespondedCount // EKLENDİ
    };

    if (currentProp.id) {
        await supabase.from('ilanlar').update(dbPayload).eq('id', currentProp.id);
        setProperties(prev => prev.map(p => p.id === currentProp.id ? currentProp as PropertyListing : p))
    } else {
        const { data } = await supabase.from('ilanlar').insert([dbPayload]).select().single();
        if(data) {
            setProperties(prev => [{...currentProp, id: data.id} as PropertyListing, ...prev])
        } else {
            setProperties(prev => [{...currentProp, id: Math.floor(Math.random() * 10000)} as PropertyListing, ...prev])
        }
    }
    setIsPropertyDialogOpen(false)
  }

  const archiveProperty = async (id: number) => {
    if(window.confirm("Bu ilan silinecek, emin misiniz? (İlan arşive kaldırılacaktır.)")) {
        await supabase.from('ilanlar').update({ archived: true, is_active: false }).eq('id', id);
        setProperties(prev => prev.map(prop => prop.id === id ? { ...prop, archived: true, isActive: false } : prop))
    }
  }

  const restoreProperty = async (id: number) => {
    await supabase.from('ilanlar').update({ archived: false, is_active: true }).eq('id', id);
    setProperties(prev => prev.map(prop => prop.id === id ? { ...prop, archived: false, isActive: true } : prop))
  }

  const archivePatient = async (id: number) => {
    if(window.confirm("Bu müşteri silinecek, emin misiniz? (Müşteri arşive kaldırılacaktır.)")) {
        setPatients(prev => prev.map(p => p.id === id ? { ...p, archived: true } : p))
    }
  }

  const restorePatient = async (id: number) => {
    setPatients(prev => prev.map(p => p.id === id ? { ...p, archived: false } : p))
  }

  const togglePlatform = (platform: string) => {
    const currentPlatforms = currentProp.platforms || [];
    if(currentPlatforms.includes(platform)) {
      setCurrentProp({...currentProp, platforms: currentPlatforms.filter(p => p !== platform)})
    } else {
      setCurrentProp({...currentProp, platforms: [...currentPlatforms, platform]})
    }
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      const urls = files.map(f => URL.createObjectURL(f));
      setCurrentProp(prev => ({...prev, images: [...(prev.images || []), ...urls]}));
    }
  }

  const handleExcelUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
     if (e.target.files && e.target.files.length > 0) {
        const file = e.target.files[0];
        alert(`"${file.name}" başarıyla sisteme aktarıldı!`);
     }
  }

  const handleAssignBroker = () => {
    if(!selectedPropertyToAssign || !assignBrokerDialogId) { alert("Lütfen atanacak ilanı seçin!"); return; }
    
    const targetBroker = brokers.find(b => b.id === assignBrokerDialogId);
    if (!targetBroker) return;

    setProperties(prev => prev.map(p => 
      p.id.toString() === selectedPropertyToAssign 
        ? { ...p, brokerId: targetBroker.id, brokerName: targetBroker.name } 
        : p
    ));

    alert(`İlan başarıyla ${targetBroker.name} isimli gayrimenkul danışmanına atandı!`);
    setAssignBrokerDialogId(null);
    setSelectedPropertyToAssign("");
  }

  const visiblePatients = useMemo(() => {
    let list = role === "Admin" ? patients : patients.filter(p => p.brokerId === SIMULATED_BROKER_ID)
    list = list.filter(p => !p.archived)
    if (crmSearchTerm) {
      list = list.filter(p => 
        p.name.toLowerCase().includes(crmSearchTerm.toLowerCase()) || 
        p.phone.includes(crmSearchTerm) ||
        p.source.toLowerCase().includes(crmSearchTerm.toLowerCase())
      )
    }
    return list;
  }, [patients, role, crmSearchTerm])

  const visibleProperties = useMemo(() => {
    let list = properties.filter(p => !p.archived);
    if (role !== "Admin") list = list.filter(p => p.brokerId === SIMULATED_BROKER_ID)
    if (portfoySearchTerm) {
      list = list.filter(p => 
        p.title.toLowerCase().includes(portfoySearchTerm.toLowerCase()) || 
        (p.ilanNoSahibinden && p.ilanNoSahibinden.includes(portfoySearchTerm)) ||
        (p.ilanNoHepsiEmlak && p.ilanNoHepsiEmlak.includes(portfoySearchTerm)) ||
        (p.ilanNoEmlakjet && p.ilanNoEmlakjet.includes(portfoySearchTerm)) ||
        p.location.toLowerCase().includes(portfoySearchTerm.toLowerCase())
      )
    }
    return list;
  }, [properties, role, portfoySearchTerm])

  const filteredPatients = useMemo(() => {
    if (!dateRange?.from) return visiblePatients
    const from = dateRange.from
    const to = dateRange.to || dateRange.from
    let result = visiblePatients.filter(p => {
      return p.date >= from && p.date <= new Date(to.getFullYear(), to.getMonth(), to.getDate(), 23, 59, 59, 999)
    });
    return result.sort((a, b) => b.qualityScore - a.qualityScore);
  }, [dateRange, visiblePatients])

  const dynamicStats = useMemo(() => {
    const total = filteredPatients.length;
    const aiCount = filteredPatients.filter(p => p.aiSummary && p.aiSummary.length > 5).length;
    const hot = filteredPatients.filter(p => p.status === 'Hazır').length;
    const pipeline = hot * 150000; 
    return { total_traffic: total, ai_handled_count: aiCount, hot_leads: hot, pipeline_value: pipeline, traffic_change_percentage: dbStats.traffic_change_percentage }
  }, [filteredPatients, dbStats.traffic_change_percentage])
  
  const extraStats = useMemo(() => {
    const TOTAL_MESSAGE_LIMIT = 5000; 
    const remainingMessages = Math.max(TOTAL_MESSAGE_LIMIT - dynamicStats.ai_handled_count, 0);
    const messagesUsedPercentage = Math.min(((dynamicStats.ai_handled_count / TOTAL_MESSAGE_LIMIT) * 100), 100).toFixed(1);
    return { remainingMessages, messagesUsedPercentage, TOTAL_MESSAGE_LIMIT };
  }, [dynamicStats.ai_handled_count]);

  const totalEstimatedEarnings = useMemo(() => {
    return properties.reduce((acc, p) => {
        if (p.status === "Satıldı") {
            return acc + (p.price * 0.04);
        } else if (p.status === "Kiralandı") {
            return acc + p.price;
        }
        return acc;
    }, 0);
  }, [properties]);

  const aiSentimentStats = useMemo(() => {
    let olumlu = 0, olumsuz = 0, belirsiz = 0;
    patients.filter(p => !p.archived).forEach(p => {
        if(p.status === "Hazır") olumlu++;
        else if(p.status === "Kayıp" || p.status === "Soğuk") olumsuz++;
        else belirsiz++;
    });
    return { olumlu, olumsuz, belirsiz };
  }, [patients]);

  const updateBrokerCommission = (id: number, type: 'sale' | 'rent', val: string) => {
    setBrokers(prev => prev.map(b => b.id === id ? {...b, [type === 'sale' ? 'saleCommission' : 'rentCommission']: Number(val)} : b))
  }

  const SentimentCard = ({ title, count, baseColor, filterFn }: { title: string, count: number, baseColor: "olumlu" | "olumsuz" | "belirsiz", filterFn: (p: ClientLead) => boolean }) => {
    const list = patients.filter(p => !p.archived).filter(filterFn);
    const styles = {
        olumlu: { border: "border-emerald-500/20", bg: "bg-emerald-500/10", title: "text-emerald-400", count: "text-emerald-300" },
        olumsuz: { border: "border-rose-500/20", bg: "bg-rose-500/10", title: "text-rose-400", count: "text-rose-300" },
        belirsiz: { border: "border-amber-500/20", bg: "bg-amber-500/10", title: "text-amber-400", count: "text-amber-300" }
    }[baseColor];

    return (
         <Dialog>
             <DialogTrigger asChild>
                 <Card className={`${styles.border} ${styles.bg} cursor-pointer hover:bg-opacity-50 transition-all shadow-sm`}>
                     <CardHeader className="pb-2"><CardTitle className={`${styles.title} text-base`}>{title}</CardTitle></CardHeader>
                     <CardContent><div className={`text-3xl font-bold ${styles.count}`}>{count}</div></CardContent>
                 </Card>
             </DialogTrigger>
             <DialogContent className="!max-w-[100vw] !w-[100vw] !h-[100vh] !m-0 !p-6 !rounded-none overflow-y-auto bg-slate-900 border-none text-slate-200 flex flex-col">
                 <DialogHeader>
                     <DialogTitle className="text-white text-2xl">{title} Yaklaşımlı Müşteriler</DialogTitle>
                     <DialogDescription className="text-slate-400">Toplam {count} müşteri listeleniyor.</DialogDescription>
                 </DialogHeader>
                 <Table className="mt-4 flex-1">
                     <TableHeader className="bg-slate-800/80 border-b border-white/10">
                         <TableRow className="hover:bg-transparent border-white/10">
                             <TableHead className="text-slate-300">İsim</TableHead>
                             <TableHead className="text-slate-300">Telefon</TableHead>
                             <TableHead className="text-slate-300">Durum</TableHead>
                             <TableHead className="text-slate-300">Puan</TableHead>
                             <TableHead className="text-slate-300">Yapay Zeka Özeti</TableHead>
                             <TableHead className="text-slate-300">Son Etkileşim</TableHead>
                         </TableRow>
                     </TableHeader>
                     <TableBody>
                         {list.map(p => (
                             <TableRow key={p.id} className="hover:bg-white/5 border-white/5">
                                 <TableCell className="font-medium text-white">{p.name}</TableCell>
                                 <TableCell className="text-slate-300">{p.phone}</TableCell>
                                 <TableCell className="text-slate-300">{p.status}</TableCell>
                                 <TableCell className="text-slate-300">{p.qualityScore}</TableCell>
                                 <TableCell className="max-w-[400px]">
                                     <Dialog>
                                         <DialogTrigger asChild>
                                             <div className="cursor-pointer text-xs text-indigo-400 hover:text-indigo-300 hover:underline line-clamp-2">
                                                 {p.aiSummary || "Özet bulunamadı."}
                                             </div>
                                         </DialogTrigger>
                                         <DialogContent className="sm:max-w-[500px] bg-slate-900 border-white/10 text-slate-200">
                                             <DialogHeader>
                                                 <DialogTitle className="text-white flex items-center gap-2"><Bot className="h-5 w-5 text-indigo-400" /> Yapay Zeka Özeti Detayı</DialogTitle>
                                                 <DialogDescription>Görüşme detaylarının tamamı.</DialogDescription>
                                             </DialogHeader>
                                             <div className="mt-4 p-4 bg-slate-800 rounded-xl leading-relaxed whitespace-pre-wrap max-h-[60vh] overflow-y-auto border border-white/5">
                                                 {p.aiSummary || "Özet bulunamadı."}
                                             </div>
                                         </DialogContent>
                                     </Dialog>
                                 </TableCell>
                                 <TableCell className="text-xs text-slate-400">{p.lastTouch}</TableCell>
                             </TableRow>
                         ))}
                     </TableBody>
                 </Table>
             </DialogContent>
         </Dialog>
    )
  }

  const renderPatientRow = (patient: ClientLead, isArchive: boolean = false) => {
    const status = statusConfig[patient.status] || statusConfig["Nötr"]
    const currentOperationTypes = patient.operationType || []

    return (
      <TableRow key={patient.id} className={`${patient.lastTouchType === "customer" && patient.lastTouch.includes("dk") ? "bg-rose-500/10 hover:bg-rose-500/20" : "hover:bg-white/5"} border-white/5 ${isArchive ? "opacity-75" : ""}`}>
        <TableCell>
          <Badge variant="secondary" className={`${status.bgColor} ${status.textColor} border-0 shadow-sm`}>
            <span className={`mr-1.5 h-2 w-2 rounded-full ${status.color}`} />
            {status.label}
          </Badge>
        </TableCell>

        <TableCell>
            <div className="flex items-center gap-1">
                <Star className={`h-4 w-4 ${patient.qualityScore >= 80 ? 'text-amber-400 fill-amber-400' : patient.qualityScore >= 50 ? 'text-slate-400 fill-slate-400' : 'text-slate-600'}`} />
                <span className={`font-bold ${patient.qualityScore >= 80 ? 'text-emerald-400' : patient.qualityScore >= 50 ? 'text-blue-400' : 'text-slate-500'}`}>
                    {patient.qualityScore}
                </span>
            </div>
        </TableCell>
        
        <TableCell>
          <div className="flex flex-col">
            <span className="font-medium text-white flex items-center gap-2">
              <span className="text-lg">{patient.countryFlag}</span>
              {patient.name}
            </span>
            <span className="text-sm text-slate-400">{patient.phone}</span>
          </div>
        </TableCell>
        
        <TableCell>
           <Input 
             className="h-8 w-[110px] text-xs bg-slate-800 border-white/10 text-white focus-visible:bg-slate-700 disabled:opacity-50" 
             placeholder="Örn: Instagram" 
             value={patient.source} 
             disabled={isArchive}
             onChange={(e) => updatePatientField(patient.id, "source", e.target.value)}
           />
        </TableCell>

        <TableCell>
          <Select value={patient.paymentMethod} disabled={isArchive} onValueChange={(val) => updatePatientField(patient.id, "paymentMethod", val)}>
            <SelectTrigger className="h-8 w-[100px] text-xs bg-slate-800 border-white/10 text-white focus-visible:bg-slate-700 disabled:opacity-50"><SelectValue /></SelectTrigger>
            <SelectContent className="bg-slate-900 border-white/10 text-slate-200">
              <SelectItem value="Nakit">Nakit</SelectItem>
              <SelectItem value="Kredi">Kredi</SelectItem>
              <SelectItem value="Takas">Takas</SelectItem>
              <SelectItem value="Kripto">Kripto</SelectItem>
              <SelectItem value="Kapora">Kapora</SelectItem>
            </SelectContent>
          </Select>
        </TableCell>

        <TableCell>
          <Select value={patient.urgency} disabled={isArchive} onValueChange={(val) => updatePatientField(patient.id, "urgency", val)}>
            <SelectTrigger className="h-8 w-[130px] text-xs bg-slate-800 border-white/10 text-white focus-visible:bg-slate-700 disabled:opacity-50"><SelectValue /></SelectTrigger>
            <SelectContent className="bg-slate-900 border-white/10 text-slate-200">
              <SelectItem value="1-3 Ay (Sıcak)">1-3 Ay (Sıcak)</SelectItem>
              <SelectItem value="3-6 Ay (Ilık)">3-6 Ay (Ilık)</SelectItem>
              <SelectItem value="Yatırım (Soğuk)">Yatırım (Soğuk)</SelectItem>
            </SelectContent>
          </Select>
        </TableCell>

        <TableCell className="max-w-[160px]">
          <Dialog>
            <DialogTrigger asChild>
              <div className="cursor-pointer group flex items-start gap-2 hover:bg-white/5 p-1.5 rounded-md transition-colors w-[150px]">
                <div className="flex-1 min-w-0">
                   <p className="text-sm text-slate-400 truncate w-full group-hover:text-slate-300">
                     {patient.aiSummary || "Özet yok."}
                   </p>
                   <span className="text-[10px] text-indigo-400 font-medium group-hover:underline mt-1 block">Tamamını Oku</span>
                </div>
                <FileText className="h-3 w-3 text-slate-500 mt-1 opacity-50 group-hover:opacity-100 flex-shrink-0" />
              </div>
            </DialogTrigger>
            <DialogContent className="max-w-3xl bg-slate-900 border-white/10 text-slate-200 shadow-2xl">
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2 text-white text-xl">
                  <Bot className="h-6 w-6 text-indigo-400" />
                  Yapay Zeka Müşteri Özeti
                </DialogTitle>
                <DialogDescription className="text-slate-400 text-base">{patient.name} ile yapılan görüşme detayları.</DialogDescription>
              </DialogHeader>
              <div className="mt-4 p-6 bg-slate-800/50 rounded-xl text-base leading-relaxed whitespace-pre-wrap max-h-[60vh] overflow-y-auto border border-white/5">
                {patient.aiSummary || "Özet bulunamadı."}
              </div>
            </DialogContent>
          </Dialog>
        </TableCell>

        <TableCell>
          <div className={`text-sm ${patient.lastTouchType === "customer" ? "text-rose-400 font-medium" : "text-slate-400"}`}>
            {patient.lastTouch}
          </div>
        </TableCell>

        <TableCell>
          <Select defaultValue={patient.appointmentStatus} disabled={isArchive} onValueChange={(value) => updateAppointmentStatus(patient.id, value)}>
            <SelectTrigger className={`w-[140px] h-8 text-xs font-medium border ring-1 ring-inset transition-colors disabled:opacity-50 ${
              patient.appointmentStatus === 'Satıldı' ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30 ring-emerald-500/20' :
              patient.appointmentStatus === 'İlgilenmiyor' ? 'bg-rose-500/20 text-rose-400 border-rose-500/30 ring-rose-500/10' :
              patient.appointmentStatus === 'Teklif Verildi' ? 'bg-blue-500/20 text-blue-400 border-blue-500/30 ring-blue-500/10' :
              'bg-slate-800 text-slate-300 border-white/10 ring-white/5'
            }`}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-slate-900 border-white/10 text-slate-200">
              <SelectItem value="Bekleniyor">⏳ Bekleniyor</SelectItem>
              <SelectItem value="Teklif Verildi">💼 Teklif Verildi</SelectItem>
              <SelectItem value="Satıldı">✅ Kapatıldı (Satıldı)</SelectItem>
              <SelectItem value="İlgilenmiyor">❌ İlgilenmiyor</SelectItem>
            </SelectContent>
          </Select>
        </TableCell>

        <TableCell>
            <Popover>
                <PopoverTrigger asChild>
                    <Button variant="outline" size="sm" disabled={isArchive} className="h-8 text-xs font-normal justify-start px-2 w-[140px] overflow-hidden bg-slate-800 border-white/10 text-white hover:bg-slate-700 disabled:opacity-50">
                        {currentOperationTypes.length > 0 ? (
                            <span className="truncate">{currentOperationTypes.join(", ")}</span>
                        ) : (
                            <span className="text-slate-500">Tür Seçiniz...</span>
                        )}
                    </Button>
                </PopoverTrigger>
                <PopoverContent className="w-[180px] p-2 bg-slate-900 border-white/10 text-slate-200" align="start">
                    <div className="grid gap-2">
                        {["Daire", "Villa", "Arsa", "Ticari"].map((type) => {
                            const isSelected = currentOperationTypes.includes(type)
                            return (
                                <div 
                                    key={type} 
                                    className="flex items-center space-x-2 cursor-pointer hover:bg-white/5 p-1.5 rounded-md transition-colors"
                                    onClick={(e) => { e.stopPropagation(); toggleOperationType(patient.id, type, currentOperationTypes); }}
                                >
                                    <div className={`h-4 w-4 border rounded flex items-center justify-center ${isSelected ? "bg-indigo-500 border-indigo-500 text-white" : "border-slate-600"}`}>
                                        {isSelected && <Check className="h-3 w-3" />}
                                    </div>
                                    <span className="text-sm text-slate-300">{type}</span>
                                </div>
                            )
                        })}
                    </div>
                </PopoverContent>
            </Popover>
        </TableCell>

        <TableCell className="text-center">
            <Button
                variant="ghost"
                size="sm"
                disabled={isArchive}
                className={`h-8 w-8 p-0 rounded-full transition-colors disabled:opacity-50 ${ patient.aiActive ? "bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400" : "bg-rose-500/20 hover:bg-rose-500/30 text-rose-400"}`}
                onClick={() => togglePatientAi(patient.id, patient.aiActive)}
                title={patient.aiActive ? "Botu Kapat" : "Botu Aç"}
            >
                {patient.aiActive ? <Bot className="h-4 w-4" /> : <BotOff className="h-4 w-4" />}
            </Button>
        </TableCell>

        {role === "Admin" && (
          <TableCell>
             <Badge variant="outline" className="bg-slate-800/50 text-slate-300 shadow-sm border-white/10">
               {patient.brokerId === SIMULATED_BROKER_ID ? SIMULATED_BROKER_NAME : "Diğer Danışman"}
             </Badge>
          </TableCell>
        )}

        <TableCell>
          <div className="flex items-center justify-end gap-1">
            {isArchive ? (
                <Button variant="outline" size="sm" className="h-8 gap-2 text-emerald-400 border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/20 hover:text-emerald-300 font-semibold shadow-sm rounded-lg" onClick={() => restorePatient(patient.id)}>
                    <RefreshCw className="h-3 w-3" /> {t.undo}
                </Button>
            ) : (
                <>
                    <Button variant="default" size="sm" className="h-8 gap-1 bg-indigo-600 hover:bg-indigo-500 text-white" asChild>
                      <a href={`https://wa.me/${patient.phone.replace(/\s+/g, "").replace("+", "")}`} target="_blank" rel="noopener noreferrer">
                        <MessageSquare className="h-3 w-3" />
                        <span className="hidden xl:inline">Mesaj</span>
                      </a>
                    </Button>
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="outline" size="sm" className="h-8 w-8 p-0 bg-slate-800 border-white/10 hover:bg-slate-700 text-slate-300"><StickyNote className="h-3 w-3" /></Button>
                      </DialogTrigger>
                      <DialogContent className="bg-slate-900 border-white/10 text-slate-200">
                        <DialogHeader><DialogTitle className="text-white">Görüşme Notu Ekle</DialogTitle><DialogDescription className="text-slate-400">Müşteri özel notu giriniz.</DialogDescription></DialogHeader>
                        <Textarea value={noteText} onChange={(e) => setNoteText(e.target.value)} rows={4} className="resize-none bg-slate-800 border-white/10 text-white focus-visible:bg-slate-700" />
                        <DialogFooter>
                            <DialogClose asChild><Button variant="outline" className="border-white/10 hover:bg-white/5 text-slate-300">İptal</Button></DialogClose>
                            <DialogClose asChild><Button onClick={() => setNoteText("")} className="bg-indigo-600 hover:bg-indigo-500 text-white">Kaydet</Button></DialogClose>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>
                    <Button variant="outline" size="sm" className="h-8 w-8 p-0 text-rose-400 hover:text-rose-300 hover:bg-rose-500/20 bg-slate-800 border-white/10" onClick={() => archivePatient(patient.id)}>
                      <Trash2 className="h-3 w-3" />
                    </Button>
                </>
            )}
          </div>
        </TableCell>
      </TableRow>
    )
  }

  const totalLossCount = lossReasons.reduce((sum, item) => sum + item.value, 0);

  const getPageTitleAndDesc = () => {
    switch (activeTab) {
      case "CRM": return { title: t.tabCrm, desc: "Tüm müşteri iletişimlerini ve talepleri buradan yönetebilirsiniz." };
      case "PORTFOY": return { title: t.tabPortfoy, desc: "Aktif gayrimenkul portföyünüz ve ilan detaylarınız." };
      case "ANALIZ": return { title: t.tabAnaliz, desc: "Danışman performansları ve genel sistem metrikleri." };
      case "AI_ANALIZ": return { title: t.tabAi, desc: "Yapay zekanın müşterilerle olan etkileşim raporları." };
      case "ARSIV": return { title: t.tabArsiv, desc: "Arşive kaldırılmış müşteri ve ilan kayıtlarını buradan yönetebilirsiniz." };
      default: return { title: "Dashboard", desc: "Sisteme genel bakış." };
    }
  }

  const { title: pageTitle, desc: pageDesc } = getPageTitleAndDesc();

  const navItems = [
    { id: "CRM", label: t.tabCrm, icon: <Users className="w-5 h-5" /> },
    { id: "PORTFOY", label: t.tabPortfoy, icon: <Home className="w-5 h-5" /> },
    ...(role === "Admin" ? [{ id: "ANALIZ", label: t.tabAnaliz, icon: <BarChart2 className="w-5 h-5" /> }] : []),
    ...(role === "Admin" ? [{ id: "AI_ANALIZ", label: t.tabAi, icon: <Bot className="w-5 h-5" /> }] : []),
    ...(role === "Admin" ? [{ id: "ARSIV", label: t.tabArsiv, icon: <Archive className="w-5 h-5" /> }] : [])
  ]

  if (!isAuthorized) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-slate-900 text-slate-400 font-medium">
        Oturum kontrol ediliyor, lütfen bekleyin...
      </div>
    )
  }

  return (
    <div className="flex h-screen w-full bg-slate-900 overflow-hidden font-sans text-slate-200">
      
      <Dialog open={!!assignBrokerDialogId} onOpenChange={(open) => !open && setAssignBrokerDialogId(null)}>
        <DialogContent className="bg-slate-900 border-white/10 text-slate-200">
           <DialogHeader>
              <DialogTitle className="text-white">İlan Ata</DialogTitle>
              <DialogDescription className="text-slate-400">Seçili danışmana atanacak ilanı seçin.</DialogDescription>
           </DialogHeader>
           <div className="py-4">
              <Select value={selectedPropertyToAssign} onValueChange={setSelectedPropertyToAssign}>
                 <SelectTrigger className="bg-slate-800 border-white/10 text-white"><SelectValue placeholder="İlan Seçiniz..." /></SelectTrigger>
                 <SelectContent className="bg-slate-900 border-white/10 text-slate-200">
                    {properties.filter(p => !p.archived).map(p => (
                       <SelectItem key={p.id} value={p.id.toString()}>{p.title}</SelectItem>
                    ))}
                 </SelectContent>
              </Select>
           </div>
           <DialogFooter>
              <Button variant="outline" className="border-white/10 text-slate-300 hover:bg-white/5" onClick={() => setAssignBrokerDialogId(null)}>İptal</Button>
              <Button onClick={handleAssignBroker} className="bg-indigo-600 hover:bg-indigo-500 text-white">İlanı Ata</Button>
           </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={isBrokerManagerOpen} onOpenChange={setIsBrokerManagerOpen}>
        <DialogContent className="!max-w-[96vw] !w-[96vw] bg-slate-900 border-white/10 text-slate-200">
          <DialogHeader>
             <DialogTitle className="text-white flex items-center gap-2"><UserCog className="h-5 w-5 text-indigo-400" /> Danışman Yönetimi</DialogTitle>
             <DialogDescription className="text-slate-400">Sisteme yeni danışman ekleyin, rol ve giriş bilgilerini belirleyin veya sistemden çıkarın.</DialogDescription>
          </DialogHeader>
          <div className="grid md:grid-cols-5 gap-6 pt-4">
             <div className="md:col-span-3 space-y-4">
                <h3 className="font-semibold text-white border-b border-white/10 pb-2">Mevcut Danışmanlar</h3>
                <div className="max-h-[350px] overflow-y-auto pr-2 space-y-2">
                   {brokers.map(b => (
                      <div key={b.id} className="flex items-center justify-between bg-slate-800/50 p-3 rounded-xl border border-white/5">
                         <div className="flex flex-col">
                            <span className="font-semibold text-white">{b.name} <Badge variant="outline" className="ml-2 bg-transparent text-slate-400 border-white/10">{b.role || "Broker"}</Badge></span>
                            <span className="text-xs text-slate-400 mt-1">Giriş Kullanıcı Adı: {b.username || b.name.toLowerCase().replace(/\s+/g, "")}</span>
                         </div>
                         <Button variant="outline" size="sm" className="h-8 text-rose-400 border-rose-500/20 hover:bg-rose-500/20 hover:text-rose-300" onClick={() => handleRemoveBroker(b.id)}>Sistemden Çıkar</Button>
                      </div>
                   ))}
                </div>
             </div>
             <div className="md:col-span-2 bg-slate-800/30 p-4 rounded-xl border border-white/5 space-y-4">
                <h3 className="font-semibold text-white border-b border-white/10 pb-2">Yeni Ekle</h3>
                <div className="grid grid-cols-2 gap-4">
                   <div className="space-y-1.5">
                      <Label className="text-xs text-slate-400">İsim Soyisim</Label>
                      <Input className="h-8 bg-slate-900 border-white/10 text-white" value={newBroker.name} onChange={e => setNewBroker({...newBroker, name: e.target.value})} />
                   </div>
                   <div className="space-y-1.5">
                      <Label className="text-xs text-slate-400">Kullanıcı Adı</Label>
                      <Input className="h-8 bg-slate-900 border-white/10 text-white" value={newBroker.username} onChange={e => setNewBroker({...newBroker, username: e.target.value})} />
                   </div>
                   <div className="space-y-1.5">
                      <Label className="text-xs text-slate-400">Şifre</Label>
                      <Input type="text" className="h-8 bg-slate-900 border-white/10 text-white" value={newBroker.password} onChange={e => setNewBroker({...newBroker, password: e.target.value})} />
                   </div>
                   <div className="space-y-1.5">
                      <Label className="text-xs text-slate-400">Rol</Label>
                      <Select value={newBroker.role} onValueChange={val => setNewBroker({...newBroker, role: val})}>
                         <SelectTrigger className="h-8 bg-slate-900 border-white/10 text-white"><SelectValue /></SelectTrigger>
                         <SelectContent className="bg-slate-900 border-white/10 text-slate-200">
                            <SelectItem value="Broker">Gayrimenkul Danışmanı</SelectItem>
                            <SelectItem value="Admin">Yönetici</SelectItem>
                         </SelectContent>
                      </Select>
                   </div>
                </div>
                <Button className="w-full h-8 mt-4 bg-emerald-600 hover:bg-emerald-500 text-white" onClick={handleAddBroker}>Sisteme Ekle</Button>
             </div>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={!!viewingDetail} onOpenChange={(open) => !open && setViewingDetail(null)}>
        <DialogContent className="bg-slate-900 border-white/10 text-slate-200 max-w-2xl max-h-[85vh] overflow-y-auto">
           <DialogHeader>
              <DialogTitle className="text-white flex items-center gap-2"><Home className="h-5 w-5 text-indigo-400" /> İlan & Portföy Detayı</DialogTitle>
           </DialogHeader>
           {viewingDetail && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 pt-4">
                 <div className="flex justify-between border-b border-white/10 pb-2"><span className="text-slate-400">İlan No (Sahibinden):</span> <span className="font-semibold">{viewingDetail.ilanNoSahibinden || "-"}</span></div>
                 <div className="flex justify-between border-b border-white/10 pb-2"><span className="text-slate-400">İlan No (Hepsi Emlak):</span> <span className="font-semibold">{viewingDetail.ilanNoHepsiEmlak || "-"}</span></div>
                 <div className="flex justify-between border-b border-white/10 pb-2"><span className="text-slate-400">İlan No (Emlakjet):</span> <span className="font-semibold">{viewingDetail.ilanNoEmlakjet || "-"}</span></div>
                 <div className="flex justify-between border-b border-white/10 pb-2"><span className="text-slate-400">Başlık:</span> <span className="font-semibold truncate max-w-[150px]" title={viewingDetail.title}>{viewingDetail.title}</span></div>
                 <div className="flex justify-between border-b border-white/10 pb-2"><span className="text-slate-400">Danışman:</span> <span className="font-semibold">{viewingDetail.brokerName}</span></div>
                 <div className="flex justify-between border-b border-white/10 pb-2"><span className="text-slate-400">Fiyat:</span> <span className="font-bold text-emerald-400">{viewingDetail.currency || ""}{viewingDetail.price?.toLocaleString('tr-TR')}</span></div>
                 <div className="flex justify-between border-b border-white/10 pb-2"><span className="text-slate-400">Durum:</span> <span className="font-semibold text-indigo-400">{viewingDetail.status}</span></div>
                 <div className="flex justify-between border-b border-white/10 pb-2"><span className="text-slate-400">Tarih:</span> <span className="font-semibold">{viewingDetail.ilanTarihi ? new Date(viewingDetail.ilanTarihi).toLocaleDateString('tr-TR') : "-"}</span></div>
                 <div className="flex justify-between border-b border-white/10 pb-2"><span className="text-slate-400">Brüt m²:</span> <span className="font-semibold">{viewingDetail.brutM2}</span></div>
                 <div className="flex justify-between border-b border-white/10 pb-2"><span className="text-slate-400">Net m²:</span> <span className="font-semibold">{viewingDetail.netM2}</span></div>
                 <div className="flex justify-between border-b border-white/10 pb-2"><span className="text-slate-400">Oda Sayısı:</span> <span className="font-semibold">{viewingDetail.odaSayisi}</span></div>
                 <div className="flex justify-between border-b border-white/10 pb-2"><span className="text-slate-400">Bina Yaşı:</span> <span className="font-semibold">{viewingDetail.binaYasi}</span></div>
                 <div className="flex justify-between border-b border-white/10 pb-2"><span className="text-slate-400">Bulunduğu Kat:</span> <span className="font-semibold">{viewingDetail.bulunduguKat}</span></div>
                 <div className="flex justify-between border-b border-white/10 pb-2"><span className="text-slate-400">Kat Sayısı:</span> <span className="font-semibold">{viewingDetail.katSayisi}</span></div>
                 <div className="flex justify-between border-b border-white/10 pb-2"><span className="text-slate-400">Eşyalı mı?:</span> <span className="font-semibold">{viewingDetail.esyaliMi}</span></div>
                 <div className="flex justify-between border-b border-white/10 pb-2"><span className="text-slate-400">Krediye Uygun:</span> <span className="font-semibold">{viewingDetail.krediyeUygun}</span></div>
                 <div className="flex justify-between border-b border-white/10 pb-2"><span className="text-slate-400">Kullanım Durumu:</span> <span className="font-semibold">{viewingDetail.kullanimDurumu}</span></div>
                 <div className="flex justify-between border-b border-white/10 pb-2"><span className="text-slate-400">Tapu Durumu:</span> <span className="font-semibold">{viewingDetail.tapuDurumu}</span></div>
                 <div className="flex justify-between border-b border-white/10 pb-2"><span className="text-slate-400">Takas:</span> <span className="font-semibold">{viewingDetail.takas}</span></div>
                 <div className="flex justify-between border-b border-white/10 pb-2"><span className="text-slate-400">Platform:</span> <span className="font-semibold">{viewingDetail.soldPlatform || (viewingDetail.platforms && viewingDetail.platforms.join(", ")) || "-"}</span></div>
              </div>
           )}
        </DialogContent>
      </Dialog>

      <aside className="relative hidden md:flex w-60 flex-shrink-0 flex-col z-20 bg-slate-900 backdrop-blur-2xl border-r border-slate-700 shadow-2xl overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] left-[-20%] w-64 h-64 bg-indigo-500/20 rounded-full blur-[80px]"></div>
          <div className="absolute bottom-[-10%] right-[-20%] w-64 h-64 bg-teal-500/20 rounded-full blur-[80px]"></div>
        </div>

        <div className="relative z-10 h-20 flex items-center px-5 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 shadow-lg border border-white/20">
              <Building className="h-4 w-4 text-white" />
            </div>
            <span className="text-lg font-bold text-white tracking-wide">
              {role === "Admin" ? `${companyName} Yönetici Paneli` : `${companyName} Danışman Paneli`}
            </span>
          </div>
        </div>

        <nav className="relative z-10 flex-grow px-3 py-6 space-y-2 overflow-y-auto custom-scrollbar">
           {navItems.map(item => (
             <button 
                key={item.id}
                onClick={() => setActiveTab(item.id as TabType)} 
                className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl transition-all duration-200 ease-in-out ${
                  activeTab === item.id 
                  ? 'bg-white/10 text-white shadow-lg border border-white/10 backdrop-blur-sm' 
                  : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
                }`}
             >
                {item.icon}
                <span className="font-medium text-[13px]">{item.label}</span>
             </button>
           ))}
        </nav>

        <div className="relative z-10 p-4 border-t border-white/10 bg-black/10">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
                <div className="h-9 w-9 rounded-full bg-gradient-to-tr from-indigo-500 to-teal-400 p-[2px] shadow-md">
                   <div className="h-full w-full rounded-full bg-slate-900 flex items-center justify-center">
                       <span className="text-xs font-bold text-white">{role === "Admin" ? "AD" : "BR"}</span>
                   </div>
                </div>
                <div className="flex flex-col text-left">
                   <span className="text-[13px] font-semibold text-white line-clamp-1">{userName}</span>
                   <span className="text-[11px] text-slate-400">{role}</span>
                </div>
            </div>
            <Button variant="ghost" size="icon" className="text-slate-400 hover:text-white hover:bg-rose-500/20 rounded-xl h-8 w-8 transition-colors flex-shrink-0" onClick={onLogout} title={t.logout}>
               <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative z-10">
         <header className="h-[72px] flex items-center justify-between px-4 md:px-8 bg-slate-900/80 backdrop-blur-md border-b border-white/10 sticky top-0 z-30 shadow-sm flex-shrink-0">
            <div className="md:hidden flex items-center gap-2">
               <Select value={activeTab} onValueChange={(val) => setActiveTab(val as TabType)}>
                 <SelectTrigger className="w-[180px] h-9 font-semibold bg-slate-800 border-white/10 text-white">
                    <LayoutDashboard className="h-4 w-4 mr-2" />
                    <SelectValue />
                 </SelectTrigger>
                 <SelectContent className="bg-slate-900 border-white/10 text-slate-200">
                    {navItems.map(item => (
                       <SelectItem key={item.id} value={item.id}>{item.label}</SelectItem>
                    ))}
                 </SelectContent>
               </Select>
            </div>

            <div className="hidden md:block">
               <h1 className="text-xl md:text-2xl font-bold text-white tracking-tight">
                  {pageTitle}
               </h1>
               <p className="text-sm text-slate-400 mt-0.5">{pageDesc}</p>
            </div>

            <div className="flex items-center gap-3 md:gap-4">
               <Select value={language} onValueChange={(val: LanguageType) => setLanguage(val)}>
                 <SelectTrigger className="w-[110px] md:w-[130px] h-9 font-medium bg-slate-800/50 border-white/10 text-white shadow-sm rounded-xl text-xs md:text-sm hover:bg-slate-700/50">
                   <div className="flex items-center gap-2">
                      <Globe className="h-4 w-4 text-indigo-400" />
                      <SelectValue placeholder="Dil" />
                   </div>
                 </SelectTrigger>
                 <SelectContent className="bg-slate-900 border-white/10 text-slate-200">
                   <SelectItem value="TR">🇹🇷 Türkçe</SelectItem>
                   <SelectItem value="EN">🇬🇧 English</SelectItem>
                 </SelectContent>
               </Select>

               {role === "Admin" && (
                  <Button 
                      variant={globalAiActive ? "default" : "destructive"} 
                      size="sm" 
                      onClick={toggleGlobalAi}
                      className={`gap-2 h-9 rounded-xl shadow-sm transition-all ${globalAiActive ? "bg-emerald-500 hover:bg-emerald-600 text-white" : ""}`}
                  >
                      {globalAiActive ? <Bot className="h-4 w-4" /> : <Power className="h-4 w-4" />}
                      <span className="hidden lg:inline font-medium">{globalAiActive ? t.autoPilotOn : t.systemManual}</span>
                  </Button>
               )}
               
               <Button variant="outline" size="icon" className="md:hidden h-9 w-9 rounded-xl text-rose-400 border-rose-500/20 bg-rose-500/10 hover:bg-rose-500/20" onClick={onLogout}>
                  <LogOut className="h-4 w-4" />
               </Button>
            </div>
         </header>

         <main className="flex-1 overflow-auto p-4 md:p-8 custom-scrollbar">
            
            {role === "Admin" && activeTab === "ANALIZ" && (
                <section className="mb-8 p-6 bg-slate-800/40 border border-white/10 rounded-2xl shadow-sm animate-in fade-in duration-500">
                   
                   <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                     <div className="flex items-center gap-2">
                        <Trophy className="h-6 w-6 text-indigo-400" />
                        <h2 className="text-xl font-bold text-white">Yönetici Performans Raporları</h2>
                     </div>
                     
                     <Popover>
                        <PopoverTrigger asChild>
                           <Button variant="outline" className="gap-2 h-9 px-4 rounded-xl shadow-sm bg-slate-800 border-white/10 text-slate-300 hover:bg-slate-700 hover:text-white">
                              <CalendarDays className="h-4 w-4 text-indigo-400" />
                              <span className="hidden sm:inline">{formatDateRangeTurkish(dateRange?.from, dateRange?.to)}</span>
                           </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0 rounded-xl bg-slate-900 border-white/10" align="end" side="bottom">
                           <Calendar mode="range" selected={dateRange} onSelect={(range: any) => setDateRange(range)} numberOfMonths={2} defaultMonth={dateRange?.from} />
                        </PopoverContent>
                     </Popover>
                   </div>
                   
                   <div className="grid gap-6 lg:grid-cols-2 mb-8">
                       <Card className="rounded-2xl shadow-sm border-white/10 bg-slate-800/40">
                           <CardHeader className="pb-2">
                               <CardTitle className="text-base text-white">Müşteri Niyet Analizi (Gelen Talepler)</CardTitle>
                               <CardDescription className="text-slate-400">WhatsApp'tan ulaşan müşterilerin arayış dağılımı</CardDescription>
                           </CardHeader>
                           <CardContent className="h-[250px] pt-4">
                               <ResponsiveContainer width="100%" height="100%">
                                   <PieChart>
                                       <Pie data={leadIntentData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value" label={({ name, value }) => `${name} (${value})`}>
                                           {leadIntentData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                                       </Pie>
                                       <RechartsTooltip contentStyle={{ backgroundColor: '#1e293b', color: '#f8fafc', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)' }} />
                                   </PieChart>
                               </ResponsiveContainer>
                           </CardContent>
                       </Card>

                       <Card className="rounded-2xl shadow-sm border-white/10 bg-slate-800/40">
                           <CardHeader className="pb-2">
                               <CardTitle className="text-base text-white">Portföy İlgi İstatistikleri (Top 4)</CardTitle>
                               <CardDescription className="text-slate-400">Yapay zekanın en çok sunduğu veya detayının sorulduğu ilanlar</CardDescription>
                           </CardHeader>
                           <CardContent className="h-[250px] pt-4">
                               <ResponsiveContainer width="100%" height="100%">
                                   <BarChart data={portfolioInterestData} layout="vertical" margin={{ top: 0, right: 10, left: 20, bottom: 0 }}>
                                       <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#334155" />
                                       <XAxis type="number" hide />
                                       <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} width={120} tick={{fill: '#94a3b8', fontSize: 12}} />
                                       <RechartsTooltip cursor={{fill: 'rgba(255, 255, 255, 0.05)'}} contentStyle={{ backgroundColor: '#1e293b', color: '#f8fafc', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)' }} />
                                       <Bar dataKey="views" name="Görüntülenme / Soru" fill="#8b5cf6" radius={[0,6,6,0]} barSize={24} />
                                   </BarChart>
                               </ResponsiveContainer>
                           </CardContent>
                       </Card>
                   </div>

                   <div className="grid gap-6 lg:grid-cols-2 mb-8">
                     <Card className="rounded-2xl shadow-sm border-white/10 bg-slate-800/40">
                       <CardHeader className="pb-2">
                         <div className="flex justify-between items-start">
                             <div>
                                <CardTitle className="text-base text-white">Mülk Türüne Göre Dönüşüm (Talep vs Satış)</CardTitle>
                                <CardDescription className="text-slate-400">Seçili tarihler: {formatDateRangeTurkish(dateRange?.from, dateRange?.to)}</CardDescription>
                             </div>
                          </div>
                       </CardHeader>
                       <CardContent className="h-[250px] pt-4">
                         <ResponsiveContainer width="100%" height="100%">
                           <BarChart data={conversionData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                             <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" />
                             <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8'}} />
                             <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8'}} />
                             <RechartsTooltip cursor={{fill: 'rgba(255, 255, 255, 0.05)'}} contentStyle={{ backgroundColor: '#1e293b', color: '#f8fafc', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.5)' }} />
                             <Legend iconType="circle" wrapperStyle={{ color: '#cbd5e1' }} />
                             <Bar dataKey="talep" name="Gelen Talep" fill="#64748b" radius={[6,6,0,0]} barSize={30} />
                             <Bar dataKey="satis" name="Başarılı İşlem" fill="#6366f1" radius={[6,6,0,0]} barSize={30} />
                           </BarChart>
                         </ResponsiveContainer>
                       </CardContent>
                     </Card>

                     <Card className="rounded-2xl shadow-sm border-white/10 bg-slate-800/40">
                         <CardHeader className="pb-2">
                            <CardTitle className="text-base text-white">Emlak Odaklı Kayıp Nedenleri (Loss Reasons)</CardTitle>
                            <CardDescription className="text-slate-400">Toplam {totalLossCount} kişi - Satışın/Randevunun kapanmama nedeni</CardDescription>
                         </CardHeader>
                         <CardContent className="h-[250px] pt-0">
                            {lossReasons.length > 0 ? (
                            <ResponsiveContainer width="100%" height="100%">
                               <PieChart>
                                  <Pie data={lossReasons} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value" label={({ value }) => `${value}`}>
                                  {lossReasons.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                                  </Pie>
                                  <RechartsTooltip contentStyle={{ backgroundColor: '#1e293b', color: '#f8fafc', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.5)' }} />
                                  <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{ color: '#cbd5e1' }} />
                               </PieChart>
                            </ResponsiveContainer>
                            ) : (
                            <div className="flex h-full items-center justify-center text-slate-500">Kayıp veri yok.</div>
                            )}
                         </CardContent>
                      </Card>
                   </div>

                   <div className="grid gap-6 lg:grid-cols-3 mb-8">
                     <Card className="col-span-1 lg:col-span-3 rounded-2xl shadow-sm border-white/10 bg-slate-800/40">
                       <CardHeader>
                         <CardTitle className="text-base text-white">Platform İşlem Hızı (Ortalama Gün)</CardTitle>
                         <CardDescription className="text-slate-400">Hangi platformdaki ilanlar daha hızlı sonuca ulaşıyor?</CardDescription>
                       </CardHeader>
                       <CardContent className="h-[200px]">
                         <ResponsiveContainer width="100%" height="100%">
                           <BarChart data={platformSpeedData} layout="vertical" margin={{ top: 0, right: 20, left: 10, bottom: 0 }}>
                             <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#334155" />
                             <XAxis type="number" hide />
                             <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} width={90} tick={{fill: '#94a3b8', fontSize: 12}} />
                             <RechartsTooltip cursor={{fill: 'rgba(255, 255, 255, 0.05)'}} contentStyle={{ backgroundColor: '#1e293b', color: '#f8fafc', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.5)' }} formatter={(val) => [`${val} Gün`, "Süre"]} />
                             <Bar dataKey="hiz" name="Ortalama Gün" fill="#10b981" radius={[0,6,6,0]} barSize={24}>
                                 {platformSpeedData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.hiz < 15 ? '#10b981' : entry.hiz < 20 ? '#f59e0b' : '#ef4444'} />
                                 ))}
                              </Bar>
                           </BarChart>
                         </ResponsiveContainer>
                       </CardContent>
                     </Card>
                   </div>

                   <div className="flex flex-col gap-8">
                     <Card className="rounded-2xl shadow-sm border-white/10 bg-slate-800/40 overflow-hidden">
                        <CardHeader className="bg-slate-900/50 pb-4 border-b border-white/10 flex flex-row items-center justify-between">
                           <div>
                              <CardTitle className="text-lg text-white">Gayrimenkul Danışmanı Yönetim ve Aktivite</CardTitle>
                              <CardDescription className="text-slate-400">Danışmanların son sistem hareketlerini izleyin ve onlara hızlıca ilan atayın.</CardDescription>
                           </div>
                           <Button onClick={() => setIsBrokerManagerOpen(true)} className="bg-indigo-600 hover:bg-indigo-500 text-white gap-2 h-9 rounded-xl shadow-sm hidden sm:flex">
                              <UserCog className="h-4 w-4" /> Danışman Yönetimi
                           </Button>
                        </CardHeader>
                        <CardContent className="p-0 overflow-x-auto">
                            <Table>
                               <TableHeader className="bg-slate-900/60 border-b border-white/10">
                                  <TableRow className="hover:bg-transparent border-white/10">
                                     <TableHead className="text-slate-300 font-medium pl-6">Gayrimenkul Danışmanı</TableHead>
                                     <TableHead className="text-slate-300 font-medium">Son Aksiyon</TableHead>
                                     <TableHead className="text-slate-300 font-medium">Son Giriş</TableHead>
                                     <TableHead className="text-slate-300 font-medium">En Son Kapanan İşlem</TableHead>
                                     <TableHead className="text-right text-slate-300 font-medium pr-6">Aksiyon</TableHead>
                                  </TableRow>
                               </TableHeader>
                               <TableBody>
                                  {brokers.map((broker) => (
                                     <TableRow key={broker.id} className="hover:bg-white/5 border-white/5">
                                        <TableCell className="font-semibold text-slate-200 pl-6">{broker.name}</TableCell>
                                        <TableCell className="text-sm text-slate-400">{broker.lastAction}</TableCell>
                                        <TableCell className="text-sm text-slate-400">{broker.lastLogin}</TableCell>
                                        <TableCell className="text-sm">
                                           {broker.recentDeals.length > 0 ? (
                                               <button 
                                                 onClick={() => handleViewDetail(broker.recentDeals[0].title, broker.recentDeals[0].type, broker.recentDeals[0].price, broker.name, "Yakın Zaman")}
                                                 className="bg-indigo-500/20 text-indigo-300 hover:text-indigo-200 hover:bg-indigo-500/30 px-2 py-1 rounded-md transition-colors text-left font-medium"
                                               >
                                                 {broker.recentDeals[0].title} <span className="text-indigo-400/80">({broker.recentDeals[0].type})</span>
                                               </button>
                                           ) : "-"}
                                        </TableCell>
                                        <TableCell className="text-right pr-6">
                                           <Button variant="outline" size="sm" className="h-8 text-xs bg-slate-800 hover:bg-slate-700 border-white/10 text-slate-300 shadow-sm rounded-lg" onClick={() => setAssignBrokerDialogId(broker.id)}>
                                              İlan Ata
                                           </Button>
                                        </TableCell>
                                     </TableRow>
                                  ))}
                               </TableBody>
                            </Table>
                        </CardContent>
                     </Card>

                     <Card className="rounded-2xl shadow-sm border-white/10 bg-slate-800/40 overflow-hidden">
                        <CardHeader className="bg-slate-900/50 pb-4 border-b border-white/10">
                           <CardTitle className="text-lg text-white flex items-center gap-2"><Activity className="h-5 w-5 text-emerald-400" /> En Son Yapılan İşlemler</CardTitle>
                        </CardHeader>
                        <CardContent className="p-0 overflow-x-auto">
                           <Table>
                              <TableHeader className="bg-slate-900/60 border-b border-white/10">
                                 <TableRow className="hover:bg-transparent border-white/10">
                                    <TableHead className="text-slate-300 font-medium pl-6">Danışman</TableHead>
                                    <TableHead className="text-slate-300 font-medium">İşlem Tipi</TableHead>
                                    <TableHead className="text-slate-300 font-medium">Portföy</TableHead>
                                    <TableHead className="text-slate-300 font-medium">Ödeme Şekli</TableHead>
                                    <TableHead className="text-slate-300 font-medium">Tarih</TableHead>
                                    <TableHead className="text-right text-slate-300 font-medium pr-6">Tutar</TableHead>
                                 </TableRow>
                              </TableHeader>
                              <TableBody>
                                 {recentTransactions.map(tx => (
                                    <TableRow key={tx.id} className="border-white/5 hover:bg-white/5 cursor-pointer" onClick={() => handleViewDetail(tx.property, tx.type, tx.price, tx.broker, tx.date)} title="Tüm detayları görmek için tıklayın">
                                       <TableCell className="font-semibold text-slate-200 pl-6">{tx.broker}</TableCell>
                                       <TableCell><Badge variant="outline" className={`border-0 bg-transparent ${tx.type === 'Satış' ? 'text-amber-400' : 'text-purple-400'}`}>{tx.type}</Badge></TableCell>
                                       <TableCell className="text-slate-300 font-medium hover:underline hover:text-indigo-300">{tx.property}</TableCell>
                                       <TableCell className="text-slate-400">{tx.paymentMethod}</TableCell>
                                       <TableCell className="text-slate-400 text-sm">{tx.date}</TableCell>
                                       <TableCell className="text-right text-emerald-400 font-bold pr-6">{tx.price}</TableCell>
                                    </TableRow>
                                 ))}
                              </TableBody>
                           </Table>
                        </CardContent>
                     </Card>

                     <Card className="rounded-2xl shadow-sm border-white/10 bg-slate-800/40 overflow-hidden">
                        <CardHeader className="bg-slate-900/50 pb-4 border-b border-white/10 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                           <div>
                              <CardTitle className="text-lg text-white">Gayrimenkul Danışmanı Performans Sıralaması</CardTitle>
                              <CardDescription className="text-slate-400">En fazla satış/kiralama yapandan aza doğru sıralı liste ve tahmini komisyon hesaplaması.</CardDescription>
                           </div>
                        </CardHeader>
                        <CardContent className="p-0 overflow-x-auto">
                           <Table>
                              <TableHeader className="bg-slate-900/60 border-b border-white/10">
                                 <TableRow className="hover:bg-transparent border-white/10">
                                    <TableHead className="w-16 pl-6 text-slate-300 font-medium">Derece</TableHead>
                                    <TableHead className="text-slate-300 font-medium">Gayrimenkul Danışmanı</TableHead>
                                    <TableHead className="text-center text-slate-300 font-medium">Satış / Kira İşlemi</TableHead>
                                    <TableHead className="w-24 text-center text-slate-300 font-medium">Satılık Kom. (%)</TableHead>
                                    <TableHead className="w-24 text-center text-slate-300 font-medium">Kiralık Kom. (%)</TableHead>
                                    <TableHead className="text-right text-slate-300 font-medium pr-6">Kazanç Özeti</TableHead>
                                 </TableRow>
                              </TableHeader>
                              <TableBody>
                                 {brokers.sort((a, b) => (b.sales + b.rentals) - (a.sales + a.rentals)).map((broker, index) => {
                                    const satisKazanc = (broker.totalSalesVolume * broker.saleCommission) / 100;
                                    const kiraKazanc = (broker.totalRentalVolume * broker.rentCommission) / 100;
                                    const toplamKazanc = satisKazanc + kiraKazanc;

                                    return (
                                    <TableRow key={broker.id} className="hover:bg-white/5 border-white/5">
                                       <TableCell className="font-bold pl-6">
                                          <div className="flex items-center gap-1.5 text-slate-200">
                                             <span className={`flex h-6 w-6 items-center justify-center rounded-full text-xs ${index === 0 ? "bg-amber-500/20 text-amber-400" : index === 1 ? "bg-slate-700 text-slate-300" : index === 2 ? "bg-orange-500/20 text-orange-400" : "bg-slate-800 text-slate-500"}`}>
                                                #{index + 1}
                                             </span>
                                             {index === 0 && <Trophy className="h-4 w-4 text-amber-400" />}
                                          </div>
                                       </TableCell>
                                       <TableCell>
                                          <div className="font-semibold text-sm text-slate-200">{broker.name}</div>
                                       </TableCell>
                                       <TableCell className="text-center">
                                          <div className="flex items-center justify-center gap-2">
                                             <Dialog>
                                                <DialogTrigger asChild>
                                                   <button className="text-emerald-400 font-bold bg-emerald-500/20 px-2.5 py-1 rounded-md text-xs shadow-sm hover:bg-emerald-500/30 transition-colors cursor-pointer">
                                                      {broker.sales}
                                                   </button>
                                                </DialogTrigger>
                                                <DialogContent className="max-w-2xl bg-slate-900 border-white/10 text-slate-200">
                                                   <DialogHeader>
                                                      <DialogTitle className="text-white">{broker.name} - Satış İşlemleri</DialogTitle>
                                                      <DialogDescription className="text-slate-400">Danışmanın gerçekleştirdiği satış detayları.</DialogDescription>
                                                   </DialogHeader>
                                                   <div className="max-h-[50vh] overflow-y-auto mt-2">
                                                      <Table>
                                                         <TableHeader className="bg-slate-800/80">
                                                            <TableRow className="border-white/10">
                                                               <TableHead className="text-slate-300">İlan</TableHead>
                                                               <TableHead className="text-slate-300">İşlem</TableHead>
                                                               <TableHead className="text-slate-300">Fiyat</TableHead>
                                                            </TableRow>
                                                         </TableHeader>
                                                         <TableBody>
                                                            {broker.recentDeals.filter(d => d.type === 'Satış').map((deal, idx) => (
                                                               <TableRow key={idx} className="border-white/5 hover:bg-white/5 cursor-pointer" onClick={() => handleViewDetail(deal.title, deal.type, deal.price, broker.name)} title="Portföyün tüm detaylarını incelemek için tıklayın">
                                                                  <TableCell className="font-medium hover:text-indigo-300 hover:underline">{deal.title}</TableCell>
                                                                  <TableCell><Badge variant="outline" className="text-amber-400 border-amber-400/30 bg-transparent">{deal.type}</Badge></TableCell>
                                                                  <TableCell className="text-emerald-400 font-semibold">{deal.price}</TableCell>
                                                               </TableRow>
                                                            ))}
                                                            {broker.recentDeals.filter(d => d.type === 'Satış').length === 0 && <TableRow><TableCell colSpan={3} className="text-center text-slate-500 py-4">Satış kaydı bulunamadı.</TableCell></TableRow>}
                                                         </TableBody>
                                                      </Table>
                                                   </div>
                                                </DialogContent>
                                             </Dialog>
                                             <span className="text-slate-600">/</span>
                                             <Dialog>
                                                <DialogTrigger asChild>
                                                   <button className="text-blue-400 font-bold bg-blue-500/20 px-2.5 py-1 rounded-md text-xs shadow-sm hover:bg-blue-500/30 transition-colors cursor-pointer">
                                                      {broker.rentals}
                                                   </button>
                                                </DialogTrigger>
                                                <DialogContent className="max-w-2xl bg-slate-900 border-white/10 text-slate-200">
                                                   <DialogHeader>
                                                      <DialogTitle className="text-white">{broker.name} - Kiralama İşlemleri</DialogTitle>
                                                      <DialogDescription className="text-slate-400">Danışmanın gerçekleştirdiği kiralama detayları.</DialogDescription>
                                                   </DialogHeader>
                                                   <div className="max-h-[50vh] overflow-y-auto mt-2">
                                                      <Table>
                                                         <TableHeader className="bg-slate-800/80">
                                                            <TableRow className="border-white/10">
                                                               <TableHead className="text-slate-300">İlan</TableHead>
                                                               <TableHead className="text-slate-300">İşlem</TableHead>
                                                               <TableHead className="text-slate-300">Fiyat</TableHead>
                                                            </TableRow>
                                                         </TableHeader>
                                                         <TableBody>
                                                            {broker.recentDeals.filter(d => d.type === 'Kira').map((deal, idx) => (
                                                               <TableRow key={idx} className="border-white/5 hover:bg-white/5 cursor-pointer" onClick={() => handleViewDetail(deal.title, deal.type, deal.price, broker.name)} title="Portföyün tüm detaylarını incelemek için tıklayın">
                                                                  <TableCell className="font-medium hover:text-indigo-300 hover:underline">{deal.title}</TableCell>
                                                                  <TableCell><Badge variant="outline" className="text-purple-400 border-purple-400/30 bg-transparent">{deal.type}</Badge></TableCell>
                                                                  <TableCell className="text-emerald-400 font-semibold">{deal.price}</TableCell>
                                                               </TableRow>
                                                            ))}
                                                            {broker.recentDeals.filter(d => d.type === 'Kira').length === 0 && <TableRow><TableCell colSpan={3} className="text-center text-slate-500 py-4">Kiralama kaydı bulunamadı.</TableCell></TableRow>}
                                                         </TableBody>
                                                      </Table>
                                                   </div>
                                                </DialogContent>
                                             </Dialog>
                                          </div>
                                       </TableCell>
                                       <TableCell className="text-center">
                                          <div className="flex items-center justify-center">
                                             <Input 
                                                type="number" 
                                                value={broker.saleCommission} 
                                                onChange={(e) => updateBrokerCommission(broker.id, 'sale', e.target.value)}
                                                className="h-8 w-16 px-2 text-xs font-bold text-center bg-slate-800 border-white/10 text-white rounded-md shadow-inner focus-visible:bg-slate-700"
                                             />
                                          </div>
                                       </TableCell>
                                       <TableCell className="text-center">
                                          <div className="flex items-center justify-center">
                                             <Input 
                                                type="number" 
                                                value={broker.rentCommission} 
                                                onChange={(e) => updateBrokerCommission(broker.id, 'rent', e.target.value)}
                                                className="h-8 w-16 px-2 text-xs font-bold text-center bg-slate-800 border-white/10 text-white rounded-md shadow-inner focus-visible:bg-slate-700"
                                             />
                                          </div>
                                       </TableCell>

                                       <TableCell className="text-right pr-6">
                                          <div className="flex flex-col items-end gap-1.5 text-xs">
                                             <div className="flex justify-between w-[150px] text-emerald-400 font-medium"><span>Satış:</span> <span>₺{satisKazanc.toLocaleString('tr-TR')}</span></div>
                                             <div className="flex justify-between w-[150px] text-blue-400 font-medium"><span>Kira:</span> <span>₺{kiraKazanc.toLocaleString('tr-TR')}</span></div>
                                             <div className="flex justify-between w-[150px] font-bold text-slate-200 border-t border-white/10 mt-0.5 pt-1.5">
                                                <span>Toplam:</span> <span>₺{toplamKazanc.toLocaleString('tr-TR')}</span>
                                             </div>
                                          </div>
                                       </TableCell>
                                    </TableRow>
                                    )
                                 })}
                              </TableBody>
                           </Table>
                        </CardContent>
                     </Card>

                   </div>
                </section>
            )}

            {role === "Admin" && activeTab === "AI_ANALIZ" && (
                <section className="mb-8 p-6 bg-slate-800/40 border border-white/10 rounded-2xl shadow-sm animate-in fade-in duration-500">
                    <div className="flex items-center gap-2 mb-6 border-b border-white/10 pb-4">
                        <div className="h-10 w-10 bg-indigo-500/20 rounded-xl flex items-center justify-center border border-indigo-500/30">
                           <Bot className="h-5 w-5 text-indigo-400" />
                        </div>
                        <h2 className="text-xl font-bold text-white">Yapay Zeka Etkileşim Analizi</h2>
                    </div>

                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
                        <Card className="rounded-2xl bg-slate-800/40 border-white/10 shadow-sm hover:shadow-md transition-shadow">
                            <CardHeader className="pb-2"><CardTitle className="text-sm font-semibold text-slate-400 uppercase tracking-wider">Toplam Trafik</CardTitle></CardHeader>
                            <CardContent><div className="text-3xl font-black text-white">{dynamicStats.total_traffic}</div></CardContent>
                        </Card>
                        <Card className="rounded-2xl border-indigo-500/20 bg-indigo-900/20 shadow-sm hover:shadow-md transition-shadow">
                            <CardHeader className="pb-2"><CardTitle className="text-sm font-semibold text-indigo-400 uppercase tracking-wider">Yapay Zeka Müdahalesi</CardTitle></CardHeader>
                            <CardContent><div className="text-3xl font-black text-indigo-400">{dynamicStats.ai_handled_count} <span className="text-sm font-medium text-indigo-500 ml-1">kişiye cevap verdi</span></div></CardContent>
                        </Card>
                        <Card className="rounded-2xl border-amber-500/20 bg-amber-900/20 shadow-sm hover:shadow-md transition-shadow">
                            <CardHeader className="pb-2"><CardTitle className="text-sm font-semibold text-amber-500 uppercase tracking-wider">Potansiyel Müşteri Sayısı</CardTitle></CardHeader>
                            <CardContent><div className="text-3xl font-black text-amber-500">{dynamicStats.hot_leads}</div></CardContent>
                        </Card>
                        <Card className="rounded-2xl border-rose-500/20 bg-rose-900/20 shadow-sm hover:shadow-md transition-shadow">
                            <CardHeader className="pb-2 flex flex-row justify-between items-center"><CardTitle className="text-sm font-semibold text-rose-400 uppercase tracking-wider">İnsan Temsilciye Devir</CardTitle> <UserCog className="h-4 w-4 text-rose-400" /></CardHeader>
                            <CardContent>
                                <div className="text-3xl font-black text-rose-400">18</div>
                                <div className="text-xs text-rose-500 mt-1">Son pazarlıkta devreye girildi</div>
                            </CardContent>
                        </Card>
                    </div>

                    <div className="grid gap-6 lg:grid-cols-3 mb-10">
                        <Card className="border-teal-500/20 bg-teal-900/20 lg:col-span-2 rounded-2xl shadow-sm relative overflow-hidden">
                            <div className="absolute -right-10 -top-20 w-64 h-64 bg-teal-400/5 rounded-full blur-[40px] pointer-events-none"></div>
                            <CardHeader className="flex flex-row items-center justify-between pb-2 relative z-10">
                               <CardTitle className="text-sm font-bold uppercase tracking-wider text-teal-400">Aylık Kalan Mesaj Hakkı</CardTitle>
                               <div className="h-8 w-8 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm shadow-sm border border-white/5">
                                  <MessageSquare className="h-4 w-4 text-teal-400" />
                               </div>
                            </CardHeader>
                            <CardContent className="relative z-10">
                               <div className="text-4xl font-black text-teal-300 mt-1">
                                   {extraStats.remainingMessages} <span className="text-lg font-bold text-teal-600">/ {extraStats.TOTAL_MESSAGE_LIMIT}</span>
                               </div>
                               <div className="mt-6 h-3 w-full bg-slate-800/50 rounded-full overflow-hidden shadow-inner p-[2px]">
                                   <div className="h-full bg-gradient-to-r from-teal-500 to-teal-400 rounded-full transition-all duration-1000 ease-out" style={{ width: `${extraStats.messagesUsedPercentage}%` }}></div>
                               </div>
                               <p className="text-sm text-teal-500 font-semibold mt-3">% {extraStats.messagesUsedPercentage} limit kullanıldı</p>
                            </CardContent>
                        </Card>

                        <Card className="border-blue-500/20 bg-slate-800/40 lg:col-span-1 rounded-2xl shadow-sm relative overflow-hidden">
                            <CardHeader className="pb-2">
                               <CardTitle className="text-sm font-bold flex items-center gap-2 text-white"><Database className="h-4 w-4 text-blue-400" /> İlan Senkronizasyon Durumu</CardTitle>
                            </CardHeader>
                            <CardContent className="mt-2">
                                <div className="flex items-center gap-3">
                                   <div className="relative flex h-4 w-4">
                                     <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                                     <span className="relative inline-flex rounded-full h-4 w-4 bg-blue-500"></span>
                                   </div>
                                   <div className="text-sm text-slate-300 font-medium">Bilgi Bankası Devrede</div>
                                </div>
                                <div className="mt-5 space-y-2">
                                    <div className="flex justify-between text-xs text-slate-400 border-b border-white/5 pb-2"><span>Eşlenen İlan Sayısı:</span> <span className="text-slate-200 font-bold">{properties.length} Portföy</span></div>
                                    <div className="flex justify-between text-xs text-slate-400 border-b border-white/5 pb-2"><span>Son Eşitleme:</span> <span className="text-slate-200 font-bold">10 dk önce</span></div>
                                    <div className="flex justify-between text-xs text-emerald-400 pt-1 font-semibold"><span>Sistem Sağlığı:</span> <span>%100 Başarılı</span></div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                       <TrendingUp className="h-5 w-5 text-indigo-400" />
                       Yapay Zeka Duygu & Yaklaşım Analizi
                    </h3>
                    <div className="grid gap-6 md:grid-cols-3">
                        <SentimentCard title="Olumlu Müşteriler" count={aiSentimentStats.olumlu} baseColor="olumlu" filterFn={(p) => p.status === "Hazır"} />
                        <SentimentCard title="Olumsuz & İptal" count={aiSentimentStats.olumsuz} baseColor="olumsuz" filterFn={(p) => p.status === "Kayıp" || p.status === "Soğuk"} />
                        <SentimentCard title="Belirsiz & Takipte" count={aiSentimentStats.belirsiz} baseColor="belirsiz" filterFn={(p) => p.status !== "Hazır" && p.status !== "Kayıp" && p.status !== "Soğuk"} />
                    </div>
                </section>
            )}

            {role === "Admin" && activeTab === "ARSIV" && (
                <section className="animate-in fade-in duration-500 flex flex-col gap-8 mb-8">
                    <Card className="rounded-2xl border-white/10 bg-slate-800/40 shadow-sm overflow-hidden">
                        <CardHeader className="bg-slate-900/50 pb-4 border-b border-white/10">
                            <CardTitle className="text-lg text-white flex items-center gap-2"><Users className="h-5 w-5 text-rose-400" /> Arşivlenmiş Müşteri Listesi</CardTitle>
                        </CardHeader>
                        <CardContent className="p-0">
                            <div className="overflow-x-auto">
                                <Table>
                                    <TableHeader className="bg-slate-900/60 border-b border-white/10">
                                        <TableRow className="hover:bg-transparent border-white/10">
                                          <TableHead className="w-24 text-slate-300 font-semibold">{t.status}</TableHead>
                                          <TableHead className="text-slate-300 font-semibold">{t.score}</TableHead>
                                          <TableHead className="text-slate-300 font-semibold">{t.client}</TableHead>
                                          <TableHead className="text-slate-300 font-semibold">{t.source}</TableHead>
                                          <TableHead className="text-slate-300 font-semibold">{t.payment}</TableHead>
                                          <TableHead className="text-slate-300 font-semibold">{t.urgency}</TableHead>
                                          <TableHead className="min-w-[150px] text-slate-300 font-semibold">{t.aiSummary}</TableHead>
                                          <TableHead className="w-32 text-slate-300 font-semibold">{t.lastTouch}</TableHead>
                                          <TableHead className="text-slate-300 font-semibold">{t.result}</TableHead>
                                          <TableHead className="text-slate-300 font-semibold">{t.interested}</TableHead>
                                          <TableHead className="w-24 text-center text-slate-300 font-semibold">{t.autopilot}</TableHead>
                                          <TableHead className="w-32 text-slate-300 font-semibold">{t.assigned}</TableHead>
                                          <TableHead className="w-32 text-right text-slate-300 font-semibold pr-6">{t.action}</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {patients.filter(p => p.archived).length === 0 ? (
                                            <TableRow><TableCell colSpan={13} className="h-32 text-center text-slate-500 font-medium border-white/5">Arşivde müşteri bulunmuyor.</TableCell></TableRow>
                                        ) : (
                                            patients.filter(p => p.archived).map((patient) => renderPatientRow(patient, true))
                                        )}
                                    </TableBody>
                                </Table>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="rounded-2xl border-white/10 bg-slate-800/40 shadow-sm overflow-hidden">
                        <CardHeader className="bg-slate-900/50 pb-4 border-b border-white/10">
                            <CardTitle className="text-lg text-white flex items-center gap-2"><Home className="h-5 w-5 text-rose-400" /> Arşivlenmiş İlan Listesi</CardTitle>
                        </CardHeader>
                        <CardContent className="p-0">
                            <div className="overflow-x-auto">
                                <Table className="whitespace-nowrap">
                                    <TableHeader className="bg-slate-900/60 border-b border-white/10">
                                        <TableRow className="hover:bg-transparent border-white/10">
                                          <TableHead className="w-[70px] text-slate-300 font-semibold pl-4">{t.image}</TableHead>
                                          <TableHead className="min-w-[90px] text-slate-300 font-semibold">{t.listNo}</TableHead>
                                          <TableHead className="min-w-[100px] text-slate-300 font-semibold">{t.listDate}</TableHead>
                                          <TableHead className="text-slate-300 font-semibold">{t.transType}</TableHead>
                                          <TableHead className="text-slate-300 font-semibold">{t.status}</TableHead>
                                          <TableHead className="text-slate-300 font-semibold">{t.pubSites}</TableHead>
                                          <TableHead className="min-w-[200px] text-slate-300 font-semibold">{t.titleLoc}</TableHead>
                                          <TableHead className="text-slate-300 font-semibold">{t.type}</TableHead>
                                          <TableHead className="text-slate-300 font-semibold">{t.gross}</TableHead>
                                          <TableHead className="text-slate-300 font-semibold">{t.net}</TableHead>
                                          <TableHead className="text-slate-300 font-semibold">{t.rooms}</TableHead>
                                          <TableHead className="text-slate-300 font-semibold">{t.age}</TableHead>
                                          <TableHead className="text-slate-300 font-semibold">{t.floor}</TableHead>
                                          <TableHead className="text-slate-300 font-semibold">{t.totalFloors}</TableHead>
                                          <TableHead className="text-slate-300 font-semibold">{t.furnished}</TableHead>
                                          <TableHead className="text-slate-300 font-semibold">{t.credit}</TableHead>
                                          <TableHead className="text-slate-300 font-semibold">{t.barter}</TableHead>
                                          <TableHead className="text-slate-300 font-semibold">{t.usage}</TableHead>
                                          <TableHead className="text-slate-300 font-semibold">{t.deed}</TableHead>
                                          <TableHead className="text-slate-300 font-semibold">{t.price}</TableHead>
                                          <TableHead className="text-slate-300 font-semibold">{t.broker}</TableHead>
                                          <TableHead className="text-right sticky right-0 bg-slate-900/95 shadow-[-8px_0_15px_-5px_rgba(0,0,0,0.5)] border-l border-white/5 text-slate-300 font-semibold pr-6">{t.actions}</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {properties.filter(p => p.archived).length === 0 ? (
                                            <TableRow><TableCell colSpan={22} className="text-center py-16 text-slate-500 font-medium border-white/5">Arşivde ilan bulunmuyor.</TableCell></TableRow>
                                        ) : (
                                            properties.filter(p => p.archived).map((prop) => {
                                                const islemTuru = prop.status === "Satıldı" ? "Satılık" : prop.status === "Kiralandı" ? "Kiralık" : prop.status;
                                                return (
                                                    <TableRow key={prop.id} className={`${prop.archived ? "opacity-60 bg-slate-900/50" : "hover:bg-white/5"} transition-colors border-white/5`}>
                                                        <TableCell className="pl-4">
                                                            {prop.images && prop.images.length > 0 ? (
                                                                <div className="h-10 w-10 rounded-lg overflow-hidden border border-white/10 shadow-sm">
                                                                    <img src={prop.images[0]} alt="thumbnail" className="h-full w-full object-cover" />
                                                                </div>
                                                            ) : (
                                                                <div className="h-10 w-10 bg-slate-800 rounded-lg flex items-center justify-center border border-white/10 text-slate-500 shadow-sm">
                                                                    <ImageIcon className="h-4 w-4 opacity-50" />
                                                                </div>
                                                            )}
                                                        </TableCell>
                                                        <TableCell className="font-bold text-slate-300 text-xs tracking-wider">
                                                            <div className="flex flex-col gap-0.5">
                                                                {prop.ilanNoSahibinden && <span className="text-amber-400">SHB: #{prop.ilanNoSahibinden}</span>}
                                                                {prop.ilanNoHepsiEmlak && <span className="text-rose-400">HE: #{prop.ilanNoHepsiEmlak}</span>}
                                                                {prop.ilanNoEmlakjet && <span className="text-blue-400">EJ: #{prop.ilanNoEmlakjet}</span>}
                                                                {(!prop.ilanNoSahibinden && !prop.ilanNoHepsiEmlak && !prop.ilanNoEmlakjet) && "-"}
                                                            </div>
                                                        </TableCell>
                                                        <TableCell className="text-xs font-medium text-slate-400">{prop.ilanTarihi ? new Date(prop.ilanTarihi).toLocaleDateString('tr-TR') : "-"}</TableCell>
                                                        <TableCell>
                                                            <span className={`text-xs px-2.5 py-1 rounded-md font-bold shadow-sm ${islemTuru === "Satılık" ? "bg-amber-500/20 text-amber-400 border border-amber-500/30" : "bg-purple-500/20 text-purple-400 border border-purple-500/30"}`}>
                                                                {islemTuru}
                                                            </span>
                                                        </TableCell>
                                                        <TableCell>
                                                            {prop.archived ? (
                                                                <Badge variant="secondary" className="bg-slate-800 text-slate-400 shadow-sm border-0">Arşivde</Badge>
                                                            ) : (
                                                                <Badge variant="default" className={`shadow-sm border-0 ${
                                                                    prop.status === "Satıldı" || prop.status === "Kiralandı" ? "bg-indigo-500/20 text-indigo-400 hover:bg-indigo-500/30" :
                                                                    prop.isActive ? "bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30" : ""
                                                                }`}>
                                                                    {prop.status === "Satıldı" || prop.status === "Kiralandı" ? prop.status : (prop.isActive ? "Yayında" : "Pasif")}
                                                                </Badge>
                                                            )}
                                                        </TableCell>
                                                        <TableCell>
                                                            <div className="flex flex-wrap gap-1.5 max-w-[160px]">
                                                                {prop.platforms && prop.platforms.length > 0 ? prop.platforms.map(p => (
                                                                    <span key={p} className="text-[10px] bg-slate-800 text-slate-400 font-medium px-2 py-0.5 rounded-md border border-white/10 shadow-sm">{p}</span>
                                                                )) : <span className="text-xs text-slate-500">-</span>}
                                                            </div>
                                                            {prop.soldPlatform && (
                                                                <div className="mt-1.5 flex items-center gap-1">
                                                                    <span className="text-[10px] font-bold bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-md border border-emerald-500/30 shadow-sm">
                                                                        {prop.soldPlatform} (Satış)
                                                                    </span>
                                                                </div>
                                                            )}
                                                        </TableCell>
                                                        <TableCell>
                                                            <div className="font-bold text-white text-sm line-clamp-1" title={prop.title}>{prop.title}</div>
                                                            <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium mt-1">
                                                                <MapPin className="h-3 w-3 text-indigo-400" /> {prop.location}
                                                            </div>
                                                        </TableCell>

                                                        <TableCell className="text-xs font-medium text-slate-300">{prop.type || "-"}</TableCell>
                                                        <TableCell className="text-xs font-medium text-slate-300">{prop.brutM2 ? `${prop.brutM2} m²` : "-"}</TableCell>
                                                        <TableCell className="text-xs font-medium text-slate-300">{prop.netM2 ? `${prop.netM2} m²` : "-"}</TableCell>
                                                        <TableCell className="text-xs font-bold text-slate-200">{prop.odaSayisi || "-"}</TableCell>
                                                        <TableCell className="text-xs font-medium text-slate-300">{prop.binaYasi || "-"}</TableCell>
                                                        <TableCell className="text-xs font-medium text-slate-300">{prop.bulunduguKat || "-"}</TableCell>
                                                        <TableCell className="text-xs font-medium text-slate-300">{prop.katSayisi || "-"}</TableCell>
                                                        <TableCell className="text-xs font-medium text-slate-300">{prop.esyaliMi || "-"}</TableCell>
                                                        <TableCell className="text-xs font-medium text-slate-300">{prop.krediyeUygun || "-"}</TableCell>
                                                        <TableCell className="text-xs font-medium text-slate-300">{prop.takas || "-"}</TableCell>
                                                        <TableCell className="text-xs font-medium text-slate-300">{prop.kullanimDurumu || "-"}</TableCell>
                                                        <TableCell className="text-xs font-medium text-slate-400">{prop.tapuDurumu || "-"}</TableCell>

                                                        <TableCell className="font-black text-white text-sm whitespace-nowrap">{prop.currency}{prop.price.toLocaleString('tr-TR')}</TableCell>
                                                        <TableCell className="text-xs font-semibold text-slate-300 whitespace-nowrap bg-slate-900/50 px-3 rounded-md border border-white/10">{prop.brokerName}</TableCell>
                                                        <TableCell className="text-right sticky right-0 bg-slate-900/95 shadow-[-8px_0_15px_-5px_rgba(0,0,0,0.5)] border-l border-white/5 pr-6">
                                                            {prop.archived ? (
                                                                <Button variant="outline" size="sm" className="h-8 gap-2 text-emerald-400 border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/20 hover:text-emerald-300 font-semibold shadow-sm rounded-lg" onClick={() => restoreProperty(prop.id)}>
                                                                    <RefreshCw className="h-3 w-3" /> {t.undo}
                                                                </Button>
                                                            ) : (
                                                                <div className="flex items-center justify-end gap-2">
                                                                    <Button variant="outline" size="icon" className="h-8 w-8 text-indigo-400 border-indigo-500/30 bg-indigo-500/10 hover:bg-indigo-500/20 hover:text-indigo-300 shadow-sm rounded-lg transition-colors" onClick={() => handleEditProperty(prop)}>
                                                                        <CheckCircle2 className="h-4 w-4" />
                                                                    </Button>
                                                                    <Button variant="outline" size="icon" className="h-8 w-8 text-rose-400 border-rose-500/30 bg-rose-500/10 hover:bg-rose-500/20 hover:text-rose-300 shadow-sm rounded-lg transition-colors" onClick={() => archiveProperty(prop.id)}>
                                                                        <Trash2 className="h-4 w-4" />
                                                                    </Button>
                                                                </div>
                                                            )}
                                                        </TableCell>
                                                    </TableRow>
                                                )
                                            })
                                        )}
                                    </TableBody>
                                </Table>
                            </div>
                        </CardContent>
                    </Card>
                </section>
            )}

            {activeTab === "CRM" && (
              <section className="animate-in fade-in duration-500">
                <div className="mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-slate-800/40 p-4 rounded-2xl border border-white/10 shadow-sm w-full">
                   <div className="flex items-center gap-4 w-full sm:w-auto">
                      <input 
                         type="file" 
                         accept=".xlsx, .xls, .csv" 
                         className="hidden" 
                         ref={excelInputRef} 
                         onChange={handleExcelUpload} 
                      />
                      <Button variant="outline" className="gap-2 border-emerald-500/30 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 hover:text-emerald-300 rounded-xl shadow-sm font-medium h-10 px-4 w-full sm:w-auto" onClick={() => excelInputRef.current?.click()}>
                        <UploadCloud className="h-4 w-4" /> <span className="hidden sm:inline">{t.uploadExcel}</span>
                      </Button>
                   </div>
                   
                   <div className="flex flex-col items-end gap-3 w-full sm:w-auto">
                     <div className="relative group w-full sm:w-[250px] lg:w-[350px]">
                        <Search className="absolute left-3 top-3 h-4 w-4 text-slate-500 group-focus-within:text-indigo-400 transition-colors" />
                        <Input 
                           placeholder={t.searchCrm}
                           className="pl-9 h-10 w-full rounded-xl border-white/10 bg-slate-900/50 text-white focus-visible:bg-slate-800 focus-visible:ring-indigo-500/50" 
                           value={crmSearchTerm}
                           onChange={(e) => setCrmSearchTerm(e.target.value)}
                        />
                     </div>
                     <Popover>
                       <PopoverTrigger asChild>
                         <Button variant="outline" className="gap-2 h-10 px-4 w-full sm:w-auto rounded-xl border-white/10 bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white shadow-sm font-medium">
                           <CalendarDays className="h-4 w-4 text-indigo-400" />
                           <span className="lg:inline">{formatDateRangeTurkish(dateRange?.from, dateRange?.to)}</span>
                         </Button>
                       </PopoverTrigger>
                       <PopoverContent className="w-auto p-0 rounded-2xl border-white/10 shadow-xl bg-slate-900" align="end" side="bottom" avoidCollisions={true}>
                         <Calendar mode="range" selected={dateRange} onSelect={(range: any) => setDateRange(range)} numberOfMonths={2} defaultMonth={dateRange?.from} />
                       </PopoverContent>
                     </Popover>
                   </div>
                </div>

                <Card className="rounded-2xl border-white/10 bg-slate-800/40 shadow-sm overflow-hidden">
                  <CardContent className="p-0">
                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader className="bg-slate-900/60 border-b border-white/10">
                          <TableRow className="hover:bg-transparent border-white/10">
                            <TableHead className="w-24 text-slate-300 font-semibold">{t.status}</TableHead>
                            <TableHead className="text-slate-300 font-semibold">{t.score}</TableHead>
                            <TableHead className="text-slate-300 font-semibold">{t.client}</TableHead>
                            <TableHead className="text-slate-300 font-semibold">{t.source}</TableHead>
                            <TableHead className="text-slate-300 font-semibold">{t.payment}</TableHead>
                            <TableHead className="text-slate-300 font-semibold">{t.urgency}</TableHead>
                            <TableHead className="min-w-[150px] text-slate-300 font-semibold">{t.aiSummary}</TableHead>
                            <TableHead className="w-32 text-slate-300 font-semibold">{t.lastTouch}</TableHead>
                            <TableHead className="text-slate-300 font-semibold">{t.result}</TableHead>
                            <TableHead className="text-slate-300 font-semibold">{t.interested}</TableHead>
                            <TableHead className="w-24 text-center text-slate-300 font-semibold">{t.autopilot}</TableHead>
                            {role === "Admin" && <TableHead className="w-32 text-slate-300 font-semibold">{t.assigned}</TableHead>}
                            <TableHead className="w-32 text-right text-slate-300 font-semibold pr-6">{t.action}</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {loading ? (
                              <TableRow><TableCell colSpan={16} className="h-32 text-center text-slate-500 font-medium border-white/5">
                                <RefreshCw className="h-5 w-5 animate-spin mx-auto mb-2 text-indigo-400" />
                                {t.loading}
                              </TableCell></TableRow>
                          ) : filteredPatients.length === 0 ? (
                            <TableRow><TableCell colSpan={16} className="h-32 text-center text-slate-500 font-medium border-white/5">{t.noData}</TableCell></TableRow>
                          ) : (
                            filteredPatients.map((patient) => renderPatientRow(patient, false))
                          )}
                        </TableBody>
                      </Table>
                    </div>
                  </CardContent>
                </Card>
              </section>
            )}

            {activeTab === "PORTFOY" && (
              <section className="animate-in fade-in duration-500">
                <div className="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-800/40 p-4 rounded-2xl border border-white/10 shadow-sm">
                  <div className="flex items-center gap-3 w-full justify-between">
                     <div className="relative group w-full md:w-auto">
                       <Search className="absolute left-3 top-3 h-4 w-4 text-slate-500 group-focus-within:text-indigo-400 transition-colors" />
                       <Input 
                          placeholder={t.searchPortfoy}
                          className="pl-9 h-10 w-full sm:w-[250px] lg:w-[350px] rounded-xl border-white/10 bg-slate-900/50 text-white focus-visible:bg-slate-800 focus-visible:ring-indigo-500/50" 
                          value={portfoySearchTerm}
                          onChange={(e) => setPortfoySearchTerm(e.target.value)}
                       />
                     </div>
                     <div className="flex items-center gap-3">
                        <Popover>
                          <PopoverTrigger asChild>
                            <Button variant="outline" className="gap-2 h-10 px-4 rounded-xl border-white/10 bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white shadow-sm font-medium hidden lg:flex">
                              <CalendarDays className="h-4 w-4 text-indigo-400" />
                              <span>{formatDateRangeTurkish(dateRange?.from, dateRange?.to)}</span>
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0 rounded-2xl border-white/10 shadow-xl bg-slate-900" align="end" side="bottom" avoidCollisions={true}>
                            <Calendar mode="range" selected={dateRange} onSelect={(range: any) => setDateRange(range)} numberOfMonths={2} defaultMonth={dateRange?.from} />
                          </PopoverContent>
                        </Popover>
                        <Button onClick={handleAddProperty} className="gap-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl shadow-md font-medium h-10 px-5 transition-colors whitespace-nowrap">
                          <Plus className="h-4 w-4" /> <span className="hidden sm:inline">{t.newListing}</span>
                        </Button>
                     </div>
                  </div>
                </div>
                
                <Dialog open={isPropertyDialogOpen} onOpenChange={setIsPropertyDialogOpen}>
                  <DialogContent className="sm:max-w-[700px] max-h-[85vh] overflow-y-auto rounded-2xl bg-slate-900 border-white/10 text-slate-200">
                    <DialogHeader>
                      <DialogTitle className="text-xl text-white">{currentProp.id ? "İlanı Düzenle" : "Yeni İlan Ekle"}</DialogTitle>
                      <DialogDescription className="text-slate-400">Portföyün detaylı bilgilerini giriniz.</DialogDescription>
                    </DialogHeader>
                    
                    <div className="grid gap-6 py-4">
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                         <div className="space-y-2">
                            <Label className="text-slate-300 font-semibold text-xs">Sahibinden İlan No</Label>
                            <Input className="rounded-xl bg-slate-800 border-white/10 text-white focus-visible:bg-slate-700" value={currentProp.ilanNoSahibinden || ""} onChange={(e) => setCurrentProp({...currentProp, ilanNoSahibinden: e.target.value})} />
                         </div>
                         <div className="space-y-2">
                            <Label className="text-slate-300 font-semibold text-xs">Hepsi Emlak İlan No</Label>
                            <Input className="rounded-xl bg-slate-800 border-white/10 text-white focus-visible:bg-slate-700" value={currentProp.ilanNoHepsiEmlak || ""} onChange={(e) => setCurrentProp({...currentProp, ilanNoHepsiEmlak: e.target.value})} />
                         </div>
                         <div className="space-y-2">
                            <Label className="text-slate-300 font-semibold text-xs">Emlakjet İlan No</Label>
                            <Input className="rounded-xl bg-slate-800 border-white/10 text-white focus-visible:bg-slate-700" value={currentProp.ilanNoEmlakjet || ""} onChange={(e) => setCurrentProp({...currentProp, ilanNoEmlakjet: e.target.value})} />
                         </div>
                      </div>
                      
                      <div className="grid grid-cols-1 gap-4">
                         <div className="space-y-2">
                            <Label className="text-slate-300 font-semibold">İlan Tarihi <span className="text-rose-500">*</span></Label>
                            <Input type="date" className="rounded-xl bg-slate-800 border-white/10 text-white focus-visible:bg-slate-700 [color-scheme:dark]" value={currentProp.ilanTarihi || ""} onChange={(e) => setCurrentProp({...currentProp, ilanTarihi: e.target.value})} />
                         </div>
                      </div>
                      
                      <div className="space-y-2">
                         <Label className="text-slate-300 font-semibold">İlan Başlığı <span className="text-rose-500">*</span></Label>
                         <Input className="rounded-xl bg-slate-800 border-white/10 text-white focus-visible:bg-slate-700" placeholder="Örn: Kadıköy Sahile Yakın Lüks Daire" value={currentProp.title || ""} onChange={(e) => setCurrentProp({...currentProp, title: e.target.value})} />
                      </div>

                      {role === "Admin" && (
                         <div className="space-y-2 bg-indigo-500/10 p-4 rounded-xl border border-indigo-500/20">
                            <Label className="text-indigo-400 font-bold flex items-center gap-2"><Building className="h-4 w-4" /> Gayrimenkul Danışmanı Ata</Label>
                            <Select value={currentProp.brokerId?.toString() || "0"} onValueChange={(val) => {
                               const selectedBroker = brokers.find(b => b.id === Number(val));
                               setCurrentProp({...currentProp, brokerId: Number(val), brokerName: selectedBroker ? selectedBroker.name : "Ofis Portföyü"});
                            }}>
                               <SelectTrigger className="bg-slate-800 text-white rounded-lg border-white/10 shadow-sm"><SelectValue placeholder="Danışman Seçin" /></SelectTrigger>
                               <SelectContent className="rounded-xl border-white/10 bg-slate-900 text-slate-200">
                                  <SelectItem value="0" className="font-semibold text-indigo-400">Ofis Portföyü</SelectItem>
                                  {brokers.map(b => (
                                     <SelectItem key={b.id} value={b.id.toString()}>{b.name}</SelectItem>
                                  ))}
                               </SelectContent>
                            </Select>
                         </div>
                      )}

                      <div className="space-y-3">
                         <Label className="text-slate-300 font-semibold">Hangi Sitede Paylaşıldı? <span className="text-rose-500">*</span></Label>
                         <div className="flex flex-wrap gap-2">
                            {AVAILABLE_PLATFORMS.map(platform => (
                               <Badge 
                                  key={platform}
                                  variant={currentProp.platforms?.includes(platform) ? "default" : "outline"}
                                  className={`cursor-pointer transition-colors px-3 py-1.5 text-sm rounded-lg ${currentProp.platforms?.includes(platform) ? 'bg-indigo-600 hover:bg-indigo-500 text-white border-transparent shadow-sm' : 'bg-slate-800 border-white/10 text-slate-300 hover:bg-slate-700'}`}
                                  onClick={() => togglePlatform(platform)}
                               >
                                  {platform}
                               </Badge>
                            ))}
                         </div>
                      </div>

                      <div className="grid grid-cols-3 gap-4 bg-slate-800/50 p-4 rounded-xl border border-white/10">
                         <div className="col-span-1 space-y-2">
                            <Label className="text-slate-400 font-semibold text-xs">Fiyat <span className="text-rose-500">*</span></Label>
                            <Input type="number" className="bg-slate-900 rounded-lg border-white/10 text-white font-semibold text-lg h-10 focus-visible:bg-slate-800" value={currentProp.price || ""} onChange={(e) => setCurrentProp({...currentProp, price: Number(e.target.value)})} />
                         </div>
                         <div className="col-span-1 space-y-2">
                            <Label className="text-slate-400 font-semibold text-xs">Para Birimi <span className="text-rose-500">*</span></Label>
                            <Select value={currentProp.currency || "₺"} onValueChange={(val) => setCurrentProp({...currentProp, currency: val})}>
                               <SelectTrigger className="bg-slate-900 rounded-lg border-white/10 text-white h-10 font-bold"><SelectValue /></SelectTrigger>
                               <SelectContent className="rounded-xl bg-slate-900 border-white/10 text-slate-200">
                                  <SelectItem value="₺" className="font-bold">₺ (TL)</SelectItem>
                                  <SelectItem value="$" className="font-bold">$ (USD)</SelectItem>
                                  <SelectItem value="€" className="font-bold">€ (EUR)</SelectItem>
                               </SelectContent>
                            </Select>
                         </div>
                         <div className="col-span-1 space-y-2">
                            <Label className="text-slate-400 font-semibold text-xs">Durum <span className="text-rose-500">*</span></Label>
                            <Select value={currentProp.status || "Satılık"} onValueChange={(val: any) => setCurrentProp({...currentProp, status: val})}>
                               <SelectTrigger className="bg-slate-900 rounded-lg border-white/10 text-white h-10 font-medium"><SelectValue /></SelectTrigger>
                               <SelectContent className="rounded-xl bg-slate-900 border-white/10 text-slate-200">
                                  <SelectItem value="Satılık">Satılık</SelectItem>
                                  <SelectItem value="Kiralık">Kiralık</SelectItem>
                                  <SelectItem value="Satıldı">Satıldı</SelectItem>
                                  <SelectItem value="Kiralandı">Kiralandı</SelectItem>
                               </SelectContent>
                            </Select>
                         </div>
                      </div>
                      
                      {/* EKLENDİ: Yapay Zeka Bildirim Özelliği */}
                      <div className="flex flex-row items-start space-x-3 space-y-0 rounded-xl border border-indigo-500/30 bg-indigo-500/10 p-4 shadow-sm">
                        <Checkbox
                          id="notifyAi"
                          checked={currentProp.notifyAi}
                          onCheckedChange={(checked: boolean) => setCurrentProp({ ...currentProp, notifyAi: checked })}
                          className="data-[state=checked]:bg-indigo-600 data-[state=checked]:text-white"
                        />
                        <div className="space-y-1 leading-none">
                          <Label
                            htmlFor="notifyAi"
                            className="text-indigo-400 font-semibold flex items-center gap-2 cursor-pointer"
                          >
                            <BellRing className="h-4 w-4" />
                            Bu ilanı kriterleri eşleşen müşterilere bildir
                          </Label>
                          <p className="text-sm text-slate-400">
                            Yapay zeka asistanı, arayışı (bölge, fiyat, oda sayısı) bu ilanla eşleşen pasif müşterilere otomatik WhatsApp mesajı atacaktır.
                          </p>
                        </div>
                      </div>

                      {(currentProp.status === "Satıldı" || currentProp.status === "Kiralandı") && (
                          <div className="space-y-2 border border-emerald-500/30 bg-emerald-500/10 p-4 rounded-xl shadow-inner">
                             <Label className="text-emerald-400 font-bold">İşlemin Gerçekleştiği Platform <span className="text-rose-500">*</span></Label>
                             <Select value={currentProp.soldPlatform || ""} onValueChange={(val) => setCurrentProp({...currentProp, soldPlatform: val})}>
                                <SelectTrigger className="bg-slate-900 rounded-lg border-emerald-500/30 text-emerald-400 font-medium h-10"><SelectValue placeholder="Platform Seçin" /></SelectTrigger>
                                <SelectContent className="rounded-xl border-emerald-500/30 bg-slate-900 text-emerald-200">
                                   {AVAILABLE_PLATFORMS.map(p => <SelectItem key={p} value={p}>{p}</SelectItem>)}
                                   <SelectItem value="Müşteri Yönlendirmesi">Müşteri Yönlendirmesi</SelectItem>
                                   <SelectItem value="Ofis/Diğer">Ofis/Diğer</SelectItem>
                                </SelectContent>
                             </Select>
                          </div>
                      )}

                      <div className="space-y-2">
                         <Label className="text-slate-300 font-semibold">Lokasyon <span className="text-rose-500">*</span></Label>
                         <Input className="rounded-xl bg-slate-800 border-white/10 text-white focus-visible:bg-slate-700" placeholder="İl, İlçe, Mahalle..." value={currentProp.location || ""} onChange={(e) => setCurrentProp({...currentProp, location: e.target.value})} />
                      </div>

                      <div className="space-y-2">
                         <Label className="text-slate-300 font-semibold">İlan Görselleri <span className="text-rose-500">*</span></Label>
                         <input 
                            type="file" 
                            multiple 
                            accept="image/*" 
                            className="hidden" 
                            ref={imageInputRef} 
                            onChange={handleImageUpload} 
                         />
                         <div 
                            className="border-2 border-dashed border-slate-600 rounded-xl p-8 text-center hover:bg-white/5 hover:border-indigo-400 transition-colors cursor-pointer group"
                            onClick={() => imageInputRef.current?.click()}
                         >
                            <div className="flex flex-col items-center justify-center gap-3 text-slate-400 group-hover:text-indigo-400 transition-colors">
                               <div className="h-12 w-12 bg-slate-800 group-hover:bg-indigo-500/20 rounded-full flex items-center justify-center transition-colors">
                                 <ImageIcon className="h-6 w-6" />
                               </div>
                               <span className="text-sm font-semibold">Resim Yüklemek İçin Tıklayın veya Sürükleyin</span>
                               <span className="text-xs text-slate-500">JPG, PNG (Maks 5MB)</span>
                            </div>
                         </div>
                         
                         {currentProp.images && currentProp.images.length > 0 && (
                            <div className="flex flex-wrap gap-3 mt-4 p-4 bg-slate-800/50 rounded-xl border border-white/10">
                               {currentProp.images.map((imgUrl, index) => (
                                  <div key={index} className="relative group rounded-lg overflow-hidden shadow-sm">
                                     <img src={imgUrl} alt={`upload-${index}`} className="h-20 w-20 object-cover" />
                                     <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                     <button 
                                        type="button" 
                                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-rose-500 text-white rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity shadow-md hover:bg-rose-600"
                                        onClick={(e) => {
                                           e.stopPropagation();
                                           setCurrentProp(prev => ({...prev, images: prev.images?.filter((_, i) => i !== index)}));
                                        }}
                                     >
                                        <Trash2 className="h-3 w-3" />
                                     </button>
                                  </div>
                               ))}
                            </div>
                         )}
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-slate-800/50 p-5 rounded-xl border border-white/10">
                         <div className="space-y-1.5">
                            <Label className="text-xs text-slate-400 font-bold uppercase tracking-wider">Brüt m² <span className="text-rose-500">*</span></Label>
                            <Input className="h-9 text-sm rounded-lg bg-slate-900 text-white border-white/10 font-medium focus-visible:bg-slate-800" value={currentProp.brutM2 || ""} onChange={(e) => setCurrentProp({...currentProp, brutM2: e.target.value})} />
                         </div>
                         <div className="space-y-1.5">
                            <Label className="text-xs text-slate-400 font-bold uppercase tracking-wider">Net m² <span className="text-rose-500">*</span></Label>
                            <Input className="h-9 text-sm rounded-lg bg-slate-900 text-white border-white/10 font-medium focus-visible:bg-slate-800" value={currentProp.netM2 || ""} onChange={(e) => setCurrentProp({...currentProp, netM2: e.target.value})} />
                         </div>
                         <div className="space-y-1.5">
                            <Label className="text-xs text-slate-400 font-bold uppercase tracking-wider">Oda Sayısı <span className="text-rose-500">*</span></Label>
                            <Input className="h-9 text-sm rounded-lg bg-slate-900 text-white border-white/10 font-medium focus-visible:bg-slate-800" placeholder="Örn: 3+1" value={currentProp.odaSayisi || ""} onChange={(e) => setCurrentProp({...currentProp, odaSayisi: e.target.value})} />
                         </div>
                         <div className="space-y-1.5">
                            <Label className="text-xs text-slate-400 font-bold uppercase tracking-wider">Bina Yaşı <span className="text-rose-500">*</span></Label>
                            <Input className="h-9 text-sm rounded-lg bg-slate-900 text-white border-white/10 font-medium focus-visible:bg-slate-800" value={currentProp.binaYasi || ""} onChange={(e) => setCurrentProp({...currentProp, binaYasi: e.target.value})} />
                         </div>
                         <div className="space-y-1.5">
                            <Label className="text-xs text-slate-400 font-bold uppercase tracking-wider">Bulunduğu Kat <span className="text-rose-500">*</span></Label>
                            <Input className="h-9 text-sm rounded-lg bg-slate-900 text-white border-white/10 font-medium focus-visible:bg-slate-800" value={currentProp.bulunduguKat || ""} onChange={(e) => setCurrentProp({...currentProp, bulunduguKat: e.target.value})} />
                         </div>
                         <div className="space-y-1.5">
                            <Label className="text-xs text-slate-400 font-bold uppercase tracking-wider">Kat Sayısı <span className="text-rose-500">*</span></Label>
                            <Input className="h-9 text-sm rounded-lg bg-slate-900 text-white border-white/10 font-medium focus-visible:bg-slate-800" value={currentProp.katSayisi || ""} onChange={(e) => setCurrentProp({...currentProp, katSayisi: e.target.value})} />
                         </div>
                         <div className="space-y-1.5">
                            <Label className="text-xs text-slate-400 font-bold uppercase tracking-wider">Eşyalı mı? <span className="text-rose-500">*</span></Label>
                            <Select value={currentProp.esyaliMi || "Hayır"} onValueChange={(val) => setCurrentProp({...currentProp, esyaliMi: val})}>
                               <SelectTrigger className="h-9 text-sm bg-slate-900 text-white border-white/10 rounded-lg font-medium"><SelectValue /></SelectTrigger>
                               <SelectContent className="rounded-xl bg-slate-900 border-white/10 text-slate-200"><SelectItem value="Evet">Evet</SelectItem><SelectItem value="Hayır">Hayır</SelectItem></SelectContent>
                            </Select>
                         </div>
                         <div className="space-y-1.5">
                            <Label className="text-xs text-slate-400 font-bold uppercase tracking-wider">Krediye Uygun <span className="text-rose-500">*</span></Label>
                            <Select value={currentProp.krediyeUygun || "Evet"} onValueChange={(val) => setCurrentProp({...currentProp, krediyeUygun: val})}>
                               <SelectTrigger className="h-9 text-sm bg-slate-900 text-white border-white/10 rounded-lg font-medium"><SelectValue /></SelectTrigger>
                               <SelectContent className="rounded-xl bg-slate-900 border-white/10 text-slate-200"><SelectItem value="Evet">Evet</SelectItem><SelectItem value="Hayır">Hayır</SelectItem></SelectContent>
                            </Select>
                         </div>
                         <div className="space-y-1.5">
                            <Label className="text-xs text-slate-400 font-bold uppercase tracking-wider">Takas <span className="text-rose-500">*</span></Label>
                            <Select value={currentProp.takas || "Hayır"} onValueChange={(val) => setCurrentProp({...currentProp, takas: val})}>
                               <SelectTrigger className="h-9 text-sm bg-slate-900 text-white border-white/10 rounded-lg font-medium"><SelectValue /></SelectTrigger>
                               <SelectContent className="rounded-xl bg-slate-900 border-white/10 text-slate-200"><SelectItem value="Evet">Evet</SelectItem><SelectItem value="Hayır">Hayır</SelectItem></SelectContent>
                            </Select>
                         </div>
                         <div className="space-y-1.5 col-span-2 sm:col-span-1">
                            <Label className="text-xs text-slate-400 font-bold uppercase tracking-wider">Kullanım Durumu <span className="text-rose-500">*</span></Label>
                            <Select value={currentProp.kullanimDurumu || "Boş"} onValueChange={(val) => setCurrentProp({...currentProp, kullanimDurumu: val})}>
                               <SelectTrigger className="h-9 text-sm bg-slate-900 text-white border-white/10 rounded-lg font-medium"><SelectValue /></SelectTrigger>
                               <SelectContent className="rounded-xl bg-slate-900 border-white/10 text-slate-200">
                                  <SelectItem value="Boş">Boş</SelectItem>
                                  <SelectItem value="Kiracılı">Kiracılı</SelectItem>
                                  <SelectItem value="Mülk Sahibi">Mülk Sahibi</SelectItem>
                               </SelectContent>
                            </Select>
                         </div>
                         <div className="space-y-1.5 col-span-2">
                            <Label className="text-xs text-slate-400 font-bold uppercase tracking-wider">Tapu Durumu <span className="text-rose-500">*</span></Label>
                            <Select value={currentProp.tapuDurumu || "Kat Mülkiyetli"} onValueChange={(val) => setCurrentProp({...currentProp, tapuDurumu: val})}>
                               <SelectTrigger className="h-9 text-sm bg-slate-900 text-white border-white/10 rounded-lg font-medium"><SelectValue /></SelectTrigger>
                               <SelectContent className="rounded-xl bg-slate-900 border-white/10 text-slate-200">
                                  <SelectItem value="Kat İrtifaklı">Kat İrtifaklı</SelectItem>
                                  <SelectItem value="Kat Mülkiyetli">Kat Mülkiyetli</SelectItem>
                                  <SelectItem value="Hisseli Tapu">Hisseli Tapu</SelectItem>
                                  <SelectItem value="Müstakil Tapulu">Müstakil Tapulu</SelectItem>
                                  <SelectItem value="Arsa Tapulu">Arsa Tapulu</SelectItem>
                                  <SelectItem value="Kooperatif Hisseli Tapu">Kooperatif Hisseli Tapu</SelectItem>
                                  <SelectItem value="İntifa Hakkı Tesisli">İntifa Hakkı Tesisli</SelectItem>
                                  <SelectItem value="Yurtdışı Tapulu">Yurtdışı Tapulu</SelectItem>
                                  <SelectItem value="Tapu Kaydı Yok">Tapu Kaydı Yok</SelectItem>
                               </SelectContent>
                            </Select>
                         </div>
                      </div>
                    </div>
                    <DialogFooter className="mt-6 border-t border-white/10 pt-4">
                      <Button variant="outline" className="rounded-xl border-white/10 hover:bg-white/5 text-slate-300" onClick={() => setIsPropertyDialogOpen(false)}>İptal</Button>
                      <Button onClick={saveProperty} className="rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white">Kaydet</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>

                <div className="flex flex-col gap-8">
                   <Card className="rounded-2xl border-white/10 bg-slate-800/40 shadow-sm overflow-hidden">
                      <CardContent className="p-0">
                         <div className="overflow-x-auto pb-2">
                            <Table className="whitespace-nowrap">
                               <TableHeader className="bg-slate-900/60 border-b border-white/10">
                                  <TableRow className="hover:bg-transparent border-white/10">
                                     <TableHead className="w-[70px] text-slate-300 font-semibold pl-4">{t.image}</TableHead>
                                     <TableHead className="min-w-[90px] text-slate-300 font-semibold">{t.listNo}</TableHead>
                                     <TableHead className="min-w-[100px] text-slate-300 font-semibold">{t.listDate}</TableHead>
                                     <TableHead className="text-slate-300 font-semibold">{t.transType}</TableHead>
                                     <TableHead className="text-slate-300 font-semibold">{t.status}</TableHead>
                                     <TableHead className="text-slate-300 font-semibold">{t.pubSites}</TableHead>
                                     <TableHead className="min-w-[200px] text-slate-300 font-semibold">{t.titleLoc}</TableHead>
                                     {/* EKLENDİ: Yapay Zeka Tablo Başlığı */}
                                     <TableHead className="min-w-[120px] text-indigo-300 font-semibold text-center bg-indigo-500/5">Yapay Zeka Bildirimi</TableHead>
                                     <TableHead className="text-slate-300 font-semibold">{t.type}</TableHead>
                                     <TableHead className="text-slate-300 font-semibold">{t.gross}</TableHead>
                                     <TableHead className="text-slate-300 font-semibold">{t.net}</TableHead>
                                     <TableHead className="text-slate-300 font-semibold">{t.rooms}</TableHead>
                                     <TableHead className="text-slate-300 font-semibold">{t.age}</TableHead>
                                     <TableHead className="text-slate-300 font-semibold">{t.floor}</TableHead>
                                     <TableHead className="text-slate-300 font-semibold">{t.totalFloors}</TableHead>
                                     <TableHead className="text-slate-300 font-semibold">{t.furnished}</TableHead>
                                     <TableHead className="text-slate-300 font-semibold">{t.credit}</TableHead>
                                     <TableHead className="text-slate-300 font-semibold">{t.barter}</TableHead>
                                     <TableHead className="text-slate-300 font-semibold">{t.usage}</TableHead>
                                     <TableHead className="text-slate-300 font-semibold">{t.deed}</TableHead>
                                     <TableHead className="text-slate-300 font-semibold">{t.price}</TableHead>
                                     <TableHead className="text-slate-300 font-semibold">{t.broker}</TableHead>
                                     <TableHead className="text-right sticky right-0 bg-slate-900/95 shadow-[-8px_0_15px_-5px_rgba(0,0,0,0.5)] border-l border-white/5 text-slate-300 font-semibold pr-6">{t.actions}</TableHead>
                                  </TableRow>
                               </TableHeader>
                               <TableBody>
                                  {visibleProperties.length === 0 ? (
                                     <TableRow><TableCell colSpan={23} className="text-center py-16 text-slate-500 font-medium border-white/5">
                                        <Home className="h-8 w-8 mx-auto mb-3 text-slate-600" />
                                        {t.noListing}
                                     </TableCell></TableRow>
                                  ) : (
                                     visibleProperties.map((prop) => {
                                        const islemTuru = prop.status === "Satıldı" ? "Satılık" : prop.status === "Kiralandı" ? "Kiralık" : prop.status;
                                        
                                        return (
                                        <TableRow key={prop.id} className={`${prop.archived ? "opacity-60 bg-slate-900/50" : "hover:bg-white/5"} transition-colors border-white/5`}>
                                           <TableCell className="pl-4">
                                              {prop.images && prop.images.length > 0 ? (
                                                 <div className="h-10 w-10 rounded-lg overflow-hidden border border-white/10 shadow-sm">
                                                    <img src={prop.images[0]} alt="thumbnail" className="h-full w-full object-cover" />
                                                 </div>
                                              ) : (
                                                 <div className="h-10 w-10 bg-slate-800 rounded-lg flex items-center justify-center border border-white/10 text-slate-500 shadow-sm">
                                                    <ImageIcon className="h-4 w-4 opacity-50" />
                                                 </div>
                                              )}
                                           </TableCell>
                                           <TableCell className="font-bold text-slate-300 text-xs tracking-wider">
                                              <div className="flex flex-col gap-0.5">
                                                {prop.ilanNoSahibinden && <span className="text-amber-400">SHB: #{prop.ilanNoSahibinden}</span>}
                                                {prop.ilanNoHepsiEmlak && <span className="text-rose-400">HE: #{prop.ilanNoHepsiEmlak}</span>}
                                                {prop.ilanNoEmlakjet && <span className="text-blue-400">EJ: #{prop.ilanNoEmlakjet}</span>}
                                                {(!prop.ilanNoSahibinden && !prop.ilanNoHepsiEmlak && !prop.ilanNoEmlakjet) && "-"}
                                              </div>
                                           </TableCell>
                                           <TableCell className="text-xs font-medium text-slate-400">{prop.ilanTarihi ? new Date(prop.ilanTarihi).toLocaleDateString('tr-TR') : "-"}</TableCell>
                                           <TableCell>
                                              <span className={`text-xs px-2.5 py-1 rounded-md font-bold shadow-sm ${islemTuru === "Satılık" ? "bg-amber-500/20 text-amber-400 border border-amber-500/30" : "bg-purple-500/20 text-purple-400 border border-purple-500/30"}`}>
                                                 {islemTuru}
                                              </span>
                                           </TableCell>
                                           <TableCell>
                                              {prop.archived ? (
                                                 <Badge variant="secondary" className="bg-slate-800 text-slate-400 shadow-sm border-0">Arşivde</Badge>
                                              ) : (
                                                 <Badge variant="default" className={`shadow-sm border-0 ${
                                                    prop.status === "Satıldı" || prop.status === "Kiralandı" ? "bg-indigo-500/20 text-indigo-400 hover:bg-indigo-500/30" :
                                                    prop.isActive ? "bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30" : ""
                                                 }`}>
                                                    {prop.status === "Satıldı" || prop.status === "Kiralandı" ? prop.status : (prop.isActive ? "Yayında" : "Pasif")}
                                                 </Badge>
                                              )}
                                           </TableCell>
                                           <TableCell>
                                              <div className="flex flex-wrap gap-1.5 max-w-[160px]">
                                                 {prop.platforms && prop.platforms.length > 0 ? prop.platforms.map(p => (
                                                    <span key={p} className="text-[10px] bg-slate-800 text-slate-400 font-medium px-2 py-0.5 rounded-md border border-white/10 shadow-sm">{p}</span>
                                                 )) : <span className="text-xs text-slate-500">-</span>}
                                              </div>
                                              {prop.soldPlatform && (
                                                 <div className="mt-1.5 flex items-center gap-1">
                                                    <span className="text-[10px] font-bold bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-md border border-emerald-500/30 shadow-sm">
                                                       {prop.soldPlatform} (Satış)
                                                    </span>
                                                 </div>
                                              )}
                                           </TableCell>
                                           <TableCell>
                                              <div className="font-bold text-white text-sm line-clamp-1" title={prop.title}>{prop.title}</div>
                                              <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium mt-1">
                                                 <MapPin className="h-3 w-3 text-indigo-400" /> {prop.location}
                                              </div>
                                           </TableCell>
                                           
                                           {/* EKLENDİ: Yapay Zeka Rapor Hücresi */}
                                           <TableCell className="bg-indigo-500/5 text-center">
                                              {prop.notifyAi ? (
                                                <div className="flex flex-col items-center justify-center gap-1">
                                                    <Badge variant="outline" className="bg-indigo-500/10 text-indigo-400 border-indigo-500/30 mb-1">Aktif</Badge>
                                                    <div className="text-[10px] text-slate-400">
                                                        <span className="font-bold text-slate-300">{prop.aiNotifiedCount}</span> kişiye iletildi
                                                    </div>
                                                    {prop.aiRespondedCount !== undefined && prop.aiRespondedCount > 0 && (
                                                        <div className="text-[10px] text-emerald-400 font-semibold">
                                                            {prop.aiRespondedCount} kişi dönüş yaptı
                                                        </div>
                                                    )}
                                                </div>
                                              ) : (
                                                  <span className="text-[10px] text-slate-500">-</span>
                                              )}
                                           </TableCell>

                                           <TableCell className="text-xs font-medium text-slate-300">{prop.type || "-"}</TableCell>
                                           <TableCell className="text-xs font-medium text-slate-300">{prop.brutM2 ? `${prop.brutM2} m²` : "-"}</TableCell>
                                           <TableCell className="text-xs font-medium text-slate-300">{prop.netM2 ? `${prop.netM2} m²` : "-"}</TableCell>
                                           <TableCell className="text-xs font-bold text-slate-200">{prop.odaSayisi || "-"}</TableCell>
                                           <TableCell className="text-xs font-medium text-slate-300">{prop.binaYasi || "-"}</TableCell>
                                           <TableCell className="text-xs font-medium text-slate-300">{prop.bulunduguKat || "-"}</TableCell>
                                           <TableCell className="text-xs font-medium text-slate-300">{prop.katSayisi || "-"}</TableCell>
                                           <TableCell className="text-xs font-medium text-slate-300">{prop.esyaliMi || "-"}</TableCell>
                                           <TableCell className="text-xs font-medium text-slate-300">{prop.krediyeUygun || "-"}</TableCell>
                                           <TableCell className="text-xs font-medium text-slate-300">{prop.takas || "-"}</TableCell>
                                           <TableCell className="text-xs font-medium text-slate-300">{prop.kullanimDurumu || "-"}</TableCell>
                                           <TableCell className="text-xs font-medium text-slate-400">{prop.tapuDurumu || "-"}</TableCell>

                                           <TableCell className="font-black text-white text-sm whitespace-nowrap">{prop.currency}{prop.price.toLocaleString('tr-TR')}</TableCell>
                                           <TableCell className="text-xs font-semibold text-slate-300 whitespace-nowrap bg-slate-900/50 px-3 rounded-md border border-white/10">{prop.brokerName}</TableCell>
                                           <TableCell className="text-right sticky right-0 bg-slate-900/95 shadow-[-8px_0_15px_-5px_rgba(0,0,0,0.5)] border-l border-white/5 pr-6">
                                              {prop.archived ? (
                                                 <Button variant="outline" size="sm" className="h-8 gap-2 text-emerald-400 border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/20 hover:text-emerald-300 font-semibold shadow-sm rounded-lg" onClick={() => restoreProperty(prop.id)}>
                                                    <RefreshCw className="h-3 w-3" /> {t.undo}
                                                 </Button>
                                              ) : (
                                                 <div className="flex items-center justify-end gap-2">
                                                    <Button variant="outline" size="icon" className="h-8 w-8 text-indigo-400 border-indigo-500/30 bg-indigo-500/10 hover:bg-indigo-500/20 hover:text-indigo-300 shadow-sm rounded-lg transition-colors" onClick={() => handleEditProperty(prop)}>
                                                       <CheckCircle2 className="h-4 w-4" />
                                                    </Button>
                                                    <Button variant="outline" size="icon" className="h-8 w-8 text-rose-400 border-rose-500/30 bg-rose-500/10 hover:bg-rose-500/20 hover:text-rose-300 shadow-sm rounded-lg transition-colors" onClick={() => archiveProperty(prop.id)}>
                                                       <Trash2 className="h-4 w-4" />
                                                    </Button>
                                                 </div>
                                              )}
                                           </TableCell>
                                        </TableRow>
                                        )
                                     })
                                  )}
                               </TableBody>
                            </Table>
                         </div>
                      </CardContent>
                   </Card>
                </div>
              </section>
            )}
         </main>
      </div>
    </div>
  )
}