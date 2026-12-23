# NEOMEN LABS ✳ Creative Technology & Open Source

**02 / Editorial & commercial studio** · Six tools, one local HTML workspace. Spanish UI. No account, installation, analytics, remote fonts or backend. MIT.

[Download NEOMEN LABS](https://github.com/iamalfredovzq/neomen-labs/raw/refs/heads/main/NEOMEN-LABS.html) · [Read the pilot issue](https://github.com/iamalfredovzq/neomen-labs/raw/refs/heads/main/NEOMEN-Sin-Membrete.html)

Descarga la copia HTML y ábrela en tu navegador. La vista de código de GitHub no ejecuta la aplicación. Los datos de demostración son ficticios. Selecciona «Nueva sesión» antes de usar datos propios.

## Dos recorridos de cinco minutos

**NEOMEN** · Abre Culture Radar y selecciona Sastrería de club. Compara los últimos tres periodos con los primeros tres. Sigue la coincidencia de etiquetas hasta Fashion Atlas. Abre una ficha, añade una foto autorizada y guarda los créditos. Pasa la ficha guardada a Issue Zero, cambia el orden y descarga tu revista HTML. La primera página funciona como portada. Imprime la revista desde el navegador para generar un PDF.

**N-Stars** · En Talent DNA compara dos perfiles e introduce afinidades manuales de 0 a 100. Guarda y pasa el honorario base a Deal Simulator. Ajusta comisión, costos, derechos y descuento. Prepara una propuesta y registra el vínculo en Brand Universe. Examina rutas de contacto y etapas. Los mapas representan registros capturados manualmente, no relaciones verificadas.

## Métodos y límites

| Módulo | Regla |
| --- | --- |
| Culture Radar | Seis conteos de periodos comparables. Orden por diferencia absoluta entre bloques. Sin base positiva, se evita el porcentaje. No recopila redes en vivo. |
| Fashion Atlas | Etiquetas exactas en minúsculas, separadas por coma. Fotos convertidas localmente a JPEG de hasta 1600 px. |
| Issue Zero | Copia una ficha a la vez. El índice refleja exclusivamente las páginas guardadas. Cambiar el archivo original no altera la copia. |
| Talent DNA | Cuatro ejes editoriales. El JSON de Casting Room se importa como una sesión nueva con perfiles, tarifas, estados y restricciones. No replica el optimizador. |
| Deal Simulator | MXN antes de impuestos. Total = base + pauta + exclusividad. El descuento reduce el total. Se descuenta la comisión y después los costos del talento. El mínimo es el primer peso entero que cubre el neto objetivo con redondeo a centavos. Verifica contratos y disponibilidad. |
| Brand Universe | Búsqueda en anchura de la ruta más corta sobre un grafo no dirigido que incluye relaciones pausadas. Se muestran hasta 12 vecinos y una lista completa de vínculos directos. |

## Guardado y privacidad

Guarda cada ficha y después descarga la sesión JSON antes de cerrar. Abrir otra sesión reemplaza la actual. Un JSON contiene datos privados en texto plano y puede incluir fotos. Nunca lo publiques. La aplicación no sincroniza los datos. Cada lista admite hasta 500 entradas. Para abrir sesiones usa archivos menores de 100 MB. Guarda por proyecto y verifica el tamaño cuando incluyas muchas fotos. Revisa imágenes, texto y créditos antes de distribuir una revista o compartir una cotización.

## Desarrollo

- Ejecuta `node test.cjs` con Node 20+ para validar cálculos, separación de datos e importación.
- Ejecuta `bash browser-test.sh` en Linux con Google Chrome para probar los recorridos y la sesión vacía.
- Ejecuta `node issue-demo.cjs` para reconstruir el número de ejemplo.
- Para reportar un problema, incluye pasos mínimos, navegador y datos inventados. Evita fotos privadas, sesiones JSON o cifras de clientes. Se aceptan contribuciones en español e inglés.

[Cover Lab y Casting Room](https://github.com/iamalfredovzq/neomen-editions) · [Ocho utilidades CSV](https://github.com/iamalfredovzq/neomen-open-source)
