import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export function ContactoSection() {
  return (
    <section id="contacto" className="py-16 px-4 md:px-8 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Contacto</h2>
          <p className="text-gray-600">Estamos aquí para ayudarte con tu viaje</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Agente de viajes */}
          <Card className="bg-gradient-to-br from-[#00ADB9] to-[#008C96] text-white">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-2">Tu Agente de Viajes</h3>
              <p className="text-white/90 mb-6">Especialista en tu destino</p>

              <div className="flex items-start gap-4 mb-6">
                <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center text-3xl font-bold">
                  CM
                </div>
                <div>
                  <h4 className="text-xl font-bold">Carmen Maza</h4>
                  <p className="text-white/90">Directora de experiencias de viaje</p>
                  <p className="text-sm text-white/80 mt-1">Lunes a Viernes: 9:00 - 18:00</p>
                </div>
              </div>

              <div className="space-y-4">
                <a 
                  href="tel:+34652117789" 
                  className="flex items-center gap-3 text-white hover:text-white/80 transition"
                >
                  <Phone className="w-5 h-5" />
                  <span>+34 652 117 789</span>
                </a>
                <a 
                  href="mailto:carmen@evvi.eus" 
                  className="flex items-center gap-3 text-white hover:text-white/80 transition"
                >
                  <Mail className="w-5 h-5" />
                  <span>carmen@evvi.eus</span>
                </a>
              </div>

              <div className="mt-6 flex gap-3">
                <a
                  href="https://wa.me/34652117789"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-medium text-center transition flex items-center justify-center gap-2"
                >
                  <Phone className="w-5 h-5" />
                  WhatsApp
                </a>
                <a
                  href="mailto:carmen@evvi.eus"
                  className="flex-1 bg-white/20 hover:bg-white/30 text-white px-6 py-3 rounded-lg font-medium text-center transition flex items-center justify-center gap-2"
                >
                  <Mail className="w-5 h-5" />
                  Email
                </a>
              </div>
            </CardContent>
          </Card>

          {/* Información de la agencia */}
          <Card>
            <CardContent className="p-8">
              <div className="flex items-center gap-2 mb-6">
                <MapPin className="w-6 h-6 text-[#00ADB9]" />
                <h3 className="text-xl font-bold text-gray-900">Viajes EVVI</h3>
              </div>

              <div className="space-y-6">
                {/* Dirección */}
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Dirección</h4>
                  <p className="text-gray-600">Apostolutza Kalea, 2, 5°B</p>
                  <p className="text-gray-600">20014 Donostia / San Sebastián, Gipuzkoa</p>
                </div>

                {/* Horario */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Clock className="w-5 h-5 text-[#00ADB9]" />
                    <h4 className="font-semibold text-gray-900">Horario de atención</h4>
                  </div>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Lunes - Viernes</span>
                      <span className="font-medium text-gray-900">9:00 - 18:00</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Sábado</span>
                      <span className="font-medium text-gray-900">10:00 - 14:00</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Domingo</span>
                      <span className="font-medium text-gray-900">Cerrado</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Mapa */}
              <div className="mt-6 rounded-lg overflow-hidden h-64">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2906.8!2d-1.9812!3d43.3183!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDPCsDE5JzA2LjAiTiAxwrA1OCc1Mi4zIlc!5e0!3m2!1ses!2ses!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Ubicación de Viajes EVVI"
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
