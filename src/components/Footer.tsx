import { Mail, MapPin, Phone, Smartphone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Logo */}
        <div>
          <Link href="/" className="flex items-center gap-2">
            <Image src="/hero_apps_logo.svg" alt="Logo" width={128} height={64} className="invert brightness-0" />
            {/* <span className="text-lg font-bold text-white">heroapps</span> */}
          </Link>
        </div>

        {/* Contact Info */}
        <div className="space-y-3 text-sm">
          <div className="flex items-start gap-2">
            <MapPin size={18} />
            <p>
              Purok 1, Barangay 6, Gahonon <br />
              Daet, Camarines Norte, Philippines, 4600
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Phone size={18} /> <span>(054) 885-16-92</span>
          </div>
          <div className="flex items-center gap-2">
            <Smartphone size={18} /> <span>(+63) 910-925-7010</span>
          </div>
          <div className="flex items-center gap-2">
            <Mail size={18} /> <span>heroapps25@gmail.com</span>
          </div>
        </div>

        {/* Links */}
        <div className="grid grid-cols-2 gap-2 text-sm">
          <Link href="/" className="hover:text-blue-400">Home</Link>
          <Link href="/privacy-policy" className="hover:text-blue-400">Privacy Policy</Link>
          <Link href="/team" className="hover:text-blue-400">Team</Link>
          <Link href="/terms" className="hover:text-blue-400">Terms of Services</Link>
          <Link href="/contact" className="hover:text-blue-400">Contact Us</Link>
          <Link href="/disclaimer" className="hover:text-blue-400">Disclaimer</Link>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-700"></div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row items-center justify-between text-sm">
        <p>2025 © HeroApps. All rights reserved.</p>

        {/* Social Icons */}
        <div className="flex gap-4 mt-3 md:mt-0">
          <Link href="https://play.google.com/store/apps/dev?id=7339184330332055951&hl=en" target="_blank">
            <Image src="/icons/playstore.svg" alt="Playstore" width={24} height={24} />
          </Link>
          <Link href="https://www.linkedin.com/company/heroapps-software-development-services" target="_blank">
            <Image src="/icons/linkedin-colored.svg" alt="LinkedIn" width={24} height={24} />
          </Link>
          <Link href="https://www.instagram.com/virtualheroesbyheroapps" target="_blank">
            <Image src="/icons/instagram-colored.svg" alt="Instagram" width={24} height={24} />
          </Link>
          <Link href="https://www.facebook.com/heroapps.softwaredevelopmentservices" target="_blank">
            <Image src="/icons/facebook-colored.svg" alt="Facebook" width={24} height={24} />
          </Link>
        </div>
      </div>
    </footer>
  );
}
