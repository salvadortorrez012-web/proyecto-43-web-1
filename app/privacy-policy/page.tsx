import Link from 'next/link'

export const metadata = {
  title: 'Política de Privacidad | TenerifeDreamsExcursion',
  description: 'Política de privacidad y protección de datos de TenerifeDreamsExcursion.com',
}

export default function PrivacyPolicyPage() {
  return (
    <main className="max-w-[860px] mx-auto px-4 py-12 text-[#333]">
      <div className="mb-8">
        <Link href="/" className="text-sm text-[#1a3a5c] hover:underline">← Volver al inicio</Link>
      </div>

      <h1 className="text-3xl font-extrabold text-[#1a3a5c] mb-2">Política de Privacidad</h1>
      <p className="text-sm text-gray-500 mb-10">Última actualización: mayo de 2025</p>

      <div className="prose prose-sm max-w-none space-y-8 text-[15px] leading-relaxed">

        <section>
          <h2 className="text-xl font-bold text-[#1a3a5c] mb-3">1. Responsable del tratamiento</h2>
          <p>El responsable del tratamiento de sus datos personales es:</p>
          <ul className="mt-2 space-y-1 list-none pl-0">
            <li><strong>Denominación:</strong> TenerifeDreamsExcursion.com</li>
            <li><strong>Licencia de actividad:</strong> I-0004273.1</li>
            <li><strong>Dirección:</strong> C.C. Siam Mall, Adeje, Tenerife, España</li>
            <li><strong>Teléfono:</strong> +34 637 94 08 75</li>
            <li><strong>Email:</strong> <a href="mailto:info@tenerifedreamsexcursion.com" className="text-[#1a3a5c] hover:underline">info@tenerifedreamsexcursion.com</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[#1a3a5c] mb-3">2. Datos que recogemos</h2>
          <p>Al realizar una reserva o ponerse en contacto con nosotros, podemos recoger los siguientes datos personales:</p>
          <ul className="mt-2 space-y-1 list-disc pl-5">
            <li>Nombre y apellidos</li>
            <li>Dirección de correo electrónico</li>
            <li>Número de teléfono</li>
            <li>Datos de la reserva (actividad, fecha, número de personas)</li>
            <li>Información de pago (procesada de forma segura por PayComet — nunca almacenamos datos de tarjeta)</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[#1a3a5c] mb-3">3. Finalidad del tratamiento</h2>
          <p>Sus datos se utilizan para:</p>
          <ul className="mt-2 space-y-1 list-disc pl-5">
            <li>Gestionar y confirmar su reserva</li>
            <li>Enviarle comunicaciones relacionadas con su reserva (confirmaciones, recordatorios)</li>
            <li>Atender sus solicitudes de información o reclamaciones</li>
            <li>Cumplir con las obligaciones legales aplicables</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[#1a3a5c] mb-3">4. Base jurídica</h2>
          <p>El tratamiento de sus datos se basa en:</p>
          <ul className="mt-2 space-y-1 list-disc pl-5">
            <li><strong>Ejecución de un contrato:</strong> para gestionar su reserva.</li>
            <li><strong>Interés legítimo:</strong> para mejorar nuestros servicios y atención al cliente.</li>
            <li><strong>Obligación legal:</strong> para cumplir con la normativa fiscal y de actividades turísticas.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[#1a3a5c] mb-3">5. Conservación de los datos</h2>
          <p>Sus datos se conservarán durante el tiempo necesario para la prestación del servicio contratado y, posteriormente, durante los plazos legalmente exigibles (generalmente 5 años para obligaciones fiscales y mercantiles).</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[#1a3a5c] mb-3">6. Destinatarios</h2>
          <p>Sus datos no se cederán a terceros salvo obligación legal o cuando sea necesario para la prestación del servicio (por ejemplo, el proveedor de la actividad reservada o el procesador de pagos PayComet). No realizamos transferencias internacionales de datos fuera del Espacio Económico Europeo.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[#1a3a5c] mb-3">7. Sus derechos</h2>
          <p>Puede ejercer los siguientes derechos escribiendo a <a href="mailto:info@tenerifedreamsexcursion.com" className="text-[#1a3a5c] hover:underline">info@tenerifedreamsexcursion.com</a>:</p>
          <ul className="mt-2 space-y-1 list-disc pl-5">
            <li><strong>Acceso:</strong> conocer qué datos tratamos sobre usted.</li>
            <li><strong>Rectificación:</strong> corregir datos inexactos.</li>
            <li><strong>Supresión:</strong> solicitar la eliminación de sus datos.</li>
            <li><strong>Oposición:</strong> oponerse a determinados tratamientos.</li>
            <li><strong>Portabilidad:</strong> recibir sus datos en formato estructurado.</li>
            <li><strong>Limitación:</strong> restringir el tratamiento en determinadas circunstancias.</li>
          </ul>
          <p className="mt-3">También tiene derecho a presentar una reclamación ante la <strong>Agencia Española de Protección de Datos (AEPD)</strong> en <a href="https://www.aepd.es" target="_blank" rel="noopener noreferrer" className="text-[#1a3a5c] hover:underline">www.aepd.es</a>.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[#1a3a5c] mb-3">8. Seguridad</h2>
          <p>Aplicamos medidas técnicas y organizativas adecuadas para proteger sus datos personales frente a accesos no autorizados, pérdida o destrucción. Los pagos son procesados mediante tecnología PCI DSS Nivel 1 a través de PayComet.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[#1a3a5c] mb-3">9. Cambios en esta política</h2>
          <p>Podemos actualizar esta política periódicamente. La fecha de la última actualización aparece al inicio de este documento. Le recomendamos revisarla con regularidad.</p>
        </section>

      </div>
    </main>
  )
}
