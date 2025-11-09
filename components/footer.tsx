import Link from "next/link"
import { Mail, Phone, MapPin } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground mt-16">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h4 className="font-bold text-lg mb-4">Bizning Taomlar</h4>
            <p className="text-sm opacity-90">Sizning kunlarini eng yaxshi taomlar bilan to'ldirish uchun</p>
          </div>

          <div>
            <h5 className="font-semibold mb-4">Mahsulotlar</h5>
            <ul className="text-sm space-y-2">
              <li>
                <Link href="#" className="hover:opacity-80 transition">
                  Tezkor Ovqat
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:opacity-80 transition">
                  Makaron
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:opacity-80 transition">
                  Salatlar
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:opacity-80 transition">
                  Shirinliklar
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h5 className="font-semibold mb-4">Kompaniya</h5>
            <ul className="text-sm space-y-2">
              <li>
                <Link href="#" className="hover:opacity-80 transition">
                  Haqida
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:opacity-80 transition">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:opacity-80 transition">
                  Aloqa
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:opacity-80 transition">
                  Shartlar
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h5 className="font-semibold mb-4">Aloqa</h5>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>+998 (90) 123 45 67</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>info@taomlar.uz</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>Tashkent, Uzbekistan</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8 text-center text-sm opacity-80">
          <p>&copy; 2025 Bizning Taomlar. Barcha huquqlar himoyalangan.</p>
        </div>
      </div>
    </footer>
  )
}
