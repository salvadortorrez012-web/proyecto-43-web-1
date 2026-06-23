import Link from 'next/link'

export const metadata = {
  title: 'Política de Cookies | TenerifeDreamsExcursion',
  description: 'Política de cookies de TenerifeDreamsExcursion.com',
}

export default function CookiesPage() {
  return (
    <main className="max-w-[860px] mx-auto px-4 py-12 text-[#333]">
      <div className="mb-8">
        <Link href="/" className="text-sm text-[#1a3a5c] hover:underline">← Volver al inicio</Link>
      </div>

      <h1 className="text-3xl font-extrabold text-[#1a3a5c] mb-2">Política de Cookies</h1>
      <p className="text-sm text-gray-500 mb-10">Última actualización: mayo de 2025</p>

      <div className="prose prose-sm max-w-none space-y-8 text-[15px] leading-relaxed">

        <section>
          <h2 className="text-xl font-bold text-[#1a3a5c] mb-3">¿Qué son las cookies?</h2>
          <p>Las cookies son pequeños archivos de texto que los sitios web almacenan en su dispositivo cuando los visita. Permiten que el sitio recuerde sus preferencias y mejore su experiencia de navegación.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[#1a3a5c] mb-3">Cookies que utilizamos</h2>

          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse mt-3">
              <thead>
                <tr className="bg-[#1a3a5c] text-white">
                  <th className="text-left px-3 py-2 font-semibold rounded-tl-lg">Cookie</th>
                  <th className="text-left px-3 py-2 font-semibold">Tipo</th>
                  <th className="text-left px-3 py-2 font-semibold">Duración</th>
                  <th className="text-left px-3 py-2 font-semibold rounded-tr-lg">Finalidad</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="px-3 py-2 font-mono text-xs"><code>lang</code></td>
                  <td className="px-3 py-2">Preferencia</td>
                  <td className="px-3 py-2">1 año</td>
                  <td className="px-3 py-2">Guarda el idioma seleccionado por el usuario.</td>
                </tr>
                <tr className="border-b border-gray-100 bg-gray-50">
                  <td className="px-3 py-2 font-mono text-xs"><code>next-auth.session-token</code></td>
                  <td className="px-3 py-2">Sesión</td>
                  <td className="px-3 py-2">Sesión</td>
                  <td className="px-3 py-2">Autenticación de cuenta de usuario (área privada).</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="px-3 py-2 font-mono text-xs"><code>cart</code></td>
                  <td className="px-3 py-2">Funcional</td>
                  <td className="px-3 py-2">7 días</td>
                  <td className="px-3 py-2">Mantiene los artículos en el carrito de compra.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="mt-4">No utilizamos cookies de publicidad ni de seguimiento de terceros.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[#1a3a5c] mb-3">Cookies de terceros</h2>
          <p>El procesador de pagos <strong>PayComet</strong> puede instalar cookies técnicas necesarias para completar la transacción de pago de forma segura. Estas cookies son estrictamente necesarias y no requieren consentimiento previo.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[#1a3a5c] mb-3">Cómo gestionar las cookies</h2>
          <p>Puede configurar su navegador para bloquear o eliminar cookies. A continuación encontrará cómo hacerlo en los navegadores más habituales:</p>
          <ul className="mt-2 space-y-1 list-disc pl-5">
            <li><a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener noreferrer" className="text-[#1a3a5c] hover:underline">Google Chrome</a></li>
            <li><a href="https://support.mozilla.org/es/kb/habilitar-y-deshabilitar-cookies-sitios-web-rastrear-preferencias" target="_blank" rel="noopener noreferrer" className="text-[#1a3a5c] hover:underline">Mozilla Firefox</a></li>
            <li><a href="https://support.apple.com/es-es/guide/safari/sfri11471/mac" target="_blank" rel="noopener noreferrer" className="text-[#1a3a5c] hover:underline">Safari</a></li>
            <li><a href="https://support.microsoft.com/es-es/microsoft-edge/eliminar-las-cookies-en-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09" target="_blank" rel="noopener noreferrer" className="text-[#1a3a5c] hover:underline">Microsoft Edge</a></li>
          </ul>
          <p className="mt-3 text-sm text-gray-500">Tenga en cuenta que bloquear ciertas cookies puede afectar al funcionamiento del sitio (por ejemplo, el selector de idioma o el carrito de compra).</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[#1a3a5c] mb-3">Más información</h2>
          <p>Para cualquier consulta sobre nuestra política de cookies, contáctenos en <a href="mailto:info@tenerifedreamsexcursion.com" className="text-[#1a3a5c] hover:underline">info@tenerifedreamsexcursion.com</a>.</p>
          <p className="mt-2">Consulte también nuestra <Link href="/privacy-policy" className="text-[#1a3a5c] hover:underline">Política de Privacidad</Link> y el <Link href="/legal-notice" className="text-[#1a3a5c] hover:underline">Aviso Legal</Link>.</p>
        </section>

      </div>
    </main>
  )
}
