import Box from '@mui/material/Box'

// La firma de Ivan al pie de la pantalla de bienvenida, adaptada del pie de su proyecto Artify
// (decisión del 30/11/2026, sesión 17), en la letra de la app. El corazón y el símbolo de derechos
// de autor reemplazan palabras de la frase, así que el lector de pantalla los lee por su nombre; los
// corchetes y la barra solo adornan y se ocultan.
export function FirmaAlPie() {
  return (
    <Box
      component="footer"
      sx={{
        position: 'relative',
        textAlign: 'center',
        px: 2,
        pt: '4px',
        pb: { xs: '20px', sm: '16px' },
        color: 'text.secondary',
        fontSize: { xs: '0.8125rem', sm: '0.875rem' },
        // En el celular, menos espacio entre letras para que la frase quepa mejor.
        letterSpacing: { xs: '0.01em', sm: '0.04em' },
        lineHeight: 1.5,
        // Si la frase no cabe, se parte en dos líneas parejas y no deja una palabra sola.
        '& p': { m: '2px 0', textWrap: 'balance' },
        '& b': { color: 'text.primary' },
        '& svg': { width: '1.3em', height: '1.3em', verticalAlign: '-0.3em', mx: '5px' },
        '& svg.derechos': { width: '1em', height: '1em', verticalAlign: '-0.15em', ml: 0, mr: '6px' },
      }}
    >
      <p>
        Desarrollado con <Corazon /> desde <b aria-hidden="true">[</b>Valledupar<b aria-hidden="true">]</b> para el
        mundo.
      </p>
      <p>
        <Derechos />
        2026 Control Vehicular <span aria-hidden="true">|</span> DazaDev
      </p>
    </Box>
  )
}

// Ícono del corazón de Artify. En modo oscuro conserva su naranja; en claro va un poco más oscuro
// para llegar al contraste de 3:1 sobre el papel (decisión de Ivan del 30/11/2026).
function Corazon() {
  return (
    <Box
      component="svg"
      role="img"
      aria-label="amor"
      viewBox="0 0 24 24"
      sx={(theme) => ({ color: '#E05000', ...theme.applyStyles('dark', { color: '#f75900' }) })}
    >
      <path
        fill="currentColor"
        stroke="currentColor"
        strokeWidth={0.5}
        d="M16.317 3.923q1.962 0 3.323 1.504T21 9.057q0 .49-.079.975T20.66 11h-5.135l-1.7-2.55q-.125-.2-.35-.325T13 8q-.325 0-.587.2t-.363.5l-1.35 4.05l-.875-1.3q-.125-.2-.35-.325T9 11H3.34q-.182-.463-.261-.949T3 9.083Q3 6.93 4.348 5.427t3.31-1.504q1.026 0 1.974.418q.947.417 1.695 1.209l.673.712l.635-.673q.761-.812 1.718-1.239t1.964-.427M12 20.019q-.238 0-.478-.095t-.41-.286l-6.316-6.34q-.073-.073-.14-.146T4.52 13h3.93l1.7 2.55q.125.2.35.325t.475.125q.325 0 .6-.2t.375-.5l1.35-4.05l.85 1.3q.15.2.375.325T15 13h4.473l-.134.146l-.135.146l-6.34 6.347q-.191.19-.408.285t-.456.095"
      />
    </Box>
  )
}

// Ícono de derechos de autor de Artify. Allá era blanco; aquí toma el color del texto para verse en
// los dos modos.
function Derechos() {
  return (
    <svg className="derechos" role="img" aria-label="derechos de autor" viewBox="0 0 512 512">
      <path
        fill="currentColor"
        d="M256 8C119.033 8 8 119.033 8 256s111.033 248 248 248s248-111.033 248-248S392.967 8 256 8m117.134 346.753c-1.592 1.867-39.776 45.731-109.851 45.731c-84.692 0-144.484-63.26-144.484-145.567c0-81.303 62.004-143.401 143.762-143.401c66.957 0 101.965 37.315 103.422 38.904a12 12 0 0 1 1.238 14.623l-22.38 34.655c-4.049 6.267-12.774 7.351-18.234 2.295c-.233-.214-26.529-23.88-61.88-23.88c-46.116 0-73.916 33.575-73.916 76.082c0 39.602 25.514 79.692 74.277 79.692c38.697 0 65.28-28.338 65.544-28.625c5.132-5.565 14.059-5.033 18.508 1.053l24.547 33.572a12 12 0 0 1-.553 14.866"
      />
    </svg>
  )
}
