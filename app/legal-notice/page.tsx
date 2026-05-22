import Link from 'next/link'

export const metadata = {
  title: 'Aviso Legal | TenerifeDreamsExcursion',
  description: 'Aviso legal y condiciones de uso de TenerifeDreamsExcursion.com',
}

export default function LegalNoticePage() {
  return (
    <main className="max-w-[860px] mx-auto px-4 py-12 text-[#333]">
      <div className="mb-8">
        <Link href="/" className="text-sm text-[#1a3a5c] hover:underline">← Volver al inicio</Link>
      </div>

      <h1 className="text-3xl font-extrabold text-[#1a3a5c] mb-2">Aviso Legal</h1>
      <p className="text-sm text-gray-500 mb-10">Última actualización: mayo de 2025</p>

      <div className="prose prose-sm max-w-none space-y-8 text-[15px] leading-relaxed">

        <section>
          <h2 className="text-xl font-bold text-[#1a3a5c] mb-3">1. Identificación del titular</h2>
          <p>En cumplimiento de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y del Comercio Electrónico (LSSI-CE), se facilitan los siguientes datos:</p>
          <ul className="mt-2 space-y-1 list-none pl-0">
            <li><strong>Denominación comercial:</strong> TenerifeDreamsExcursion.com</li>
            <li><strong>Licencia de actividad turística:</strong> I-0004273.1</li>
            <li><strong>Domicilio:</strong> C.C. Siam Mall, Adeje, Tenerife, España</li>
            <li><strong>Teléfono:</strong> +34 637 94 08 75</li>
            <li><strong>Email:</strong> <a href="mailto:info@tenerifedreamsexcursion.com" className="text-[#1a3a5c] hover:underline">info@tenerifedreamsexcursion.com</a></li>
            <li><strong>Sitio web:</strong> www.tenerifedreamsexcursion.com</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[#1a3a5c] mb-3">2. Objeto y ámbito de aplicación</h2>
          <p>El presente Aviso Legal regula el acceso y uso del sitio web <strong>tenerifedreamsexcursion.com</strong>, cuya actividad principal es la intermediación y venta de excursiones y actividades turísticas en Tenerife, Islas Canarias, España.</p>
          <p className="mt-2">El acceso y uso del sitio web implica la aceptación plena de las presentes condiciones legales.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[#1a3a5c] mb-3">3. Propiedad intelectual e industrial</h2>
          <p>Todos los contenidos del sitio web (textos, imágenes, logotipos, diseño gráfico, código fuente, etc.) son propiedad de TenerifeDreamsExcursion.com o de sus licenciantes, y están protegidos por la legislación española e internacional sobre propiedad intelectual e industrial.</p>
          <p className="mt-2">Queda prohibida la reproducción, distribución, comunicación pública o transformación de dichos contenidos sin autorización expresa y por escrito del titular.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[#1a3a5c] mb-3">4. Condiciones de reserva</h2>
          <p>Las reservas realizadas a través de este sitio web están sujetas a disponibilidad y a las condiciones específicas de cada actividad, que se muestran en la página de detalle correspondiente. Entre las condiciones generales se incluyen:</p>
          <ul className="mt-2 space-y-1 list-disc pl-5">
            <li>Cancelación gratuita hasta 48 horas antes de la actividad.</li>
            <li>En caso de cancelación dentro de las 48 horas previas, el depósito puede no ser reembolsable según la actividad.</li>
            <li>TenerifeDreamsExcursion.com actúa como intermediario entre el cliente y el proveedor de la actividad.</li>
            <li>Los precios incluyen IVA y demás impuestos aplicables, salvo indicación expresa en contrario.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[#1a3a5c] mb-3">5. Responsabilidad</h2>
          <p>TenerifeDreamsExcursion.com no se responsabiliza de los daños derivados del uso incorrecto del sitio web, de interrupciones en el servicio por causas ajenas a su control, ni de los contenidos de sitios web de terceros enlazados desde esta plataforma.</p>
          <p className="mt-2">La empresa garantiza que todos los proveedores de actividades con los que trabaja cumplen con la normativa de seguridad y turismo vigente en las Islas Canarias.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[#1a3a5c] mb-3">6. Legislación aplicable y jurisdicción</h2>
          <p>El presente Aviso Legal se rige por la legislación española. Para la resolución de cualquier controversia derivada del acceso o uso de este sitio web, las partes se someten a los Juzgados y Tribunales de Santa Cruz de Tenerife, con renuncia expresa a cualquier otro fuero que pudiera corresponderles.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[#1a3a5c] mb-3">7. Contacto</h2>
          <p>Para cualquier consulta relacionada con este Aviso Legal, puede contactarnos en:</p>
          <ul className="mt-2 space-y-1 list-none pl-0">
            <li>📧 <a href="mailto:info@tenerifedreamsexcursion.com" className="text-[#1a3a5c] hover:underline">info@tenerifedreamsexcursion.com</a></li>
            <li>📞 <a href="tel:+34637940875" className="text-[#1a3a5c] hover:underline">+34 637 94 08 75</a></li>
            <li>📍 C.C. Siam Mall, Adeje, Tenerife, España</li>
          </ul>
        </section>

      </div>
    </main>
  )
}
