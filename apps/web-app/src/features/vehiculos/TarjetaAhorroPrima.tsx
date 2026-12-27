import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'
import { Cifra } from '../../components/Cifra.tsx'
import { SectionCard } from '../../components/SectionCard.tsx'
import type { AhorroPrima } from '../../types/vehiculo.ts'
import { nombreSemestre } from '../../utils/fechas.ts'
import { contar } from '../../utils/formato.ts'
import { FilaTotal, ROTULO_REGISTROS } from './TotalesDelMes.tsx'

// Cuánto va guardado para la prima del conductor en el semestre. Va en su propia tarjeta, porque ya está
// restado del neto del mes y a su lado parecería que falta restarlo. El semestre anterior sigue a la
// vista: la prima se puede pagar cuando el total ya empezó de cero (T1-A y T2-B de la maqueta del
// 26/12/2026, sesión 32).
export function TarjetaAhorroPrima({ ahorro }: { ahorro: AhorroPrima }) {
  const { semestre, valor, dias, anterior } = ahorro
  return (
    <SectionCard title="Ahorro para la prima">
      <Typography component="h3" variant="overline" sx={{ ...ROTULO_REGISTROS, mb: 1 }}>
        {nombreSemestre(semestre)}
      </Typography>
      {/* Solo la cifra va en grande: con «Ahorrado» del mismo tamaño que el título, nada resaltaba (Z1-A de
          la maqueta del 27/12/2026). */}
      <Box component="dl" sx={{ m: 0, '& dt': { fontSize: '1rem', lineHeight: '1.5rem', fontWeight: 400 } }}>
        <FilaTotal nombre="Ahorrado" destacado>
          <Cifra valor={valor} />
        </FilaTotal>
      </Box>
      <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
        {dias === 0 ? 'Aún no hay ahorros en este semestre.' : `${contar(dias, 'día', 'días')} con ahorro.`} El total empieza
        en cero cada enero y cada julio.
      </Typography>
      {anterior.valor > 0 && (
        <Box component="dl" sx={{ m: 0, mt: 1.5, pt: 1, borderTop: 1, borderColor: 'divider' }}>
          <FilaTotal nombre={nombreSemestre(anterior.semestre)}>
            <Cifra valor={anterior.valor} />
          </FilaTotal>
        </Box>
      )}
    </SectionCard>
  )
}
