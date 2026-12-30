import { createTheme } from '@mui/material/styles'
import type { ColorSystemOptions } from '@mui/material/styles'
import { darkColors, lightColors } from './colors.ts'
import type { ColorSet } from './colors.ts'

declare module '@mui/material/styles' {
  interface Palette {
    inputBorder: string
    bay: string
    chip: string
    road: string
  }
  interface PaletteOptions {
    inputBorder?: string
    bay?: string
    chip?: string
    road?: string
  }
}

function paletteFrom(colors: ColorSet): ColorSystemOptions['palette'] {
  return {
    // Con 4,5 Material UI elige texto blanco u oscuro sobre cada relleno con contraste suficiente.
    contrastThreshold: 4.5,
    // El amarillo de ruta es el color principal, pero solo como relleno: encima lleva tinta.
    primary: { main: colors.route, contrastText: colors.onRoute },
    secondary: { main: colors.ink, contrastText: colors.surface },
    info: { main: colors.info },
    success: { main: colors.success },
    warning: { main: colors.warning },
    error: { main: colors.error },
    background: { default: colors.paper, paper: colors.surface },
    text: { primary: colors.ink, secondary: colors.inkSecondary },
    divider: colors.border,
    inputBorder: colors.inputBorder,
    bay: colors.bay,
    chip: colors.chip,
    road: colors.road,
    Alert: {
      infoColor: colors.ink,
      infoStandardBg: colors.infoSoft,
      infoIconColor: colors.inkSecondary,
      successColor: colors.success,
      successStandardBg: colors.successSoft,
      successIconColor: colors.success,
      warningColor: colors.warning,
      warningStandardBg: colors.warningSoft,
      warningIconColor: colors.warning,
      errorColor: colors.error,
      errorStandardBg: colors.errorSoft,
      errorIconColor: colors.error,
    },
  }
}

// Letra Saira, elegida por Ivan el 29/11/2026 (sesión 17) en lugar de Barlow, con la escala de
// la maqueta «Bitácora de ruta».
// h3 es el título de sección (22/28) y overline, el rótulo en mayúscula (11/16).
const typography = {
  fontFamily: '"Saira", system-ui, -apple-system, "Segoe UI", Arial, sans-serif',
  h1: {
    fontSize: '1.875rem',
    lineHeight: '2.25rem',
    fontWeight: 700,
    letterSpacing: 0,
    '@media (max-width: 599.95px)': { fontSize: '1.625rem', lineHeight: '2rem' },
  },
  h2: { fontSize: '1.625rem', lineHeight: '2rem', fontWeight: 700, letterSpacing: 0 },
  h3: { fontSize: '1.375rem', lineHeight: '1.75rem', fontWeight: 700, letterSpacing: 0 },
  h4: { fontSize: '1.25rem', lineHeight: '1.625rem', fontWeight: 700, letterSpacing: 0 },
  h5: { fontSize: '1.0625rem', lineHeight: '1.5rem', fontWeight: 600, letterSpacing: 0 },
  h6: { fontSize: '0.9375rem', lineHeight: '1.25rem', fontWeight: 600, letterSpacing: 0 },
  subtitle1: { fontSize: '1.0625rem', lineHeight: '1.5rem', fontWeight: 600, letterSpacing: 0 },
  subtitle2: { fontSize: '0.9375rem', lineHeight: '1.25rem', fontWeight: 600, letterSpacing: 0 },
  body1: { fontSize: '1rem', lineHeight: '1.5rem', letterSpacing: 0 },
  body2: { fontSize: '0.875rem', lineHeight: '1.25rem', letterSpacing: 0 },
  caption: { fontSize: '0.75rem', lineHeight: '1rem', letterSpacing: 0 },
  button: {
    fontSize: '0.9375rem',
    lineHeight: '1.25rem',
    fontWeight: 600,
    letterSpacing: 0,
    textTransform: 'none' as const,
  },
  overline: {
    fontSize: '0.6875rem',
    lineHeight: '1rem',
    fontWeight: 600,
    letterSpacing: '0.12em',
    textTransform: 'uppercase' as const,
  },
}

export const theme = createTheme({
  cssVariables: { colorSchemeSelector: 'class' },
  colorSchemes: {
    light: { palette: paletteFrom(lightColors) },
    dark: { palette: paletteFrom(darkColors) },
  },
  typography,
  shape: { borderRadius: 12 },
  components: {
    MuiCssBaseline: {
      styleOverrides: (theme) => ({
        // El texto seleccionado se pinta con el amarillo de ruta y la tinta oscura encima, como un
        // resaltador (maqueta 8 de la sesión 27). El amarillo sigue siendo solo relleno.
        '::selection': {
          backgroundColor: (theme.vars || theme).palette.primary.main,
          color: (theme.vars || theme).palette.primary.contrastText,
        },
        // Fundido corto al cambiar de página (opción A de la maqueta 8): lo arma `ViewTransition`
        // en AppRoutes. El fondo de la página (root) dura lo mismo, para que el paso no tarde más.
        // Con «reducir movimiento», la página cambia de golpe.
        '::view-transition-group(.fundido), ::view-transition-old(.fundido), ::view-transition-new(.fundido), ::view-transition-group(root), ::view-transition-old(root), ::view-transition-new(root)': {
          animationDuration: '150ms',
          animationTimingFunction: 'ease-out',
        },
        '@media (prefers-reduced-motion: reduce)': {
          '::view-transition-group(*), ::view-transition-old(*), ::view-transition-new(*)': {
            animation: 'none',
          },
        },
        body: {
          // Ajusta la letra de respaldo a la altura de Saira, para que el texto no cambie de
          // tamaño si Saira tarda en cargar. Donde el navegador no lo soporta, no cambia nada.
          fontSizeAdjust: 'from-font',
          // Todos los números con el mismo ancho, para que los valores en pesos queden alineados.
          fontVariantNumeric: 'tabular-nums lining-nums',
          // Sin el destello azul del navegador al tocar en el celular: los botones y las tarjetas
          // ya responden con su propia onda.
          WebkitTapHighlightColor: 'transparent',
        },
        // Sin una palabra sola al final de un título o un párrafo («Conductor de / ejemplo»). Donde el
        // navegador no lo soporta, el texto se ve como antes (revisión de las skills de la sesión 27).
        'h1, h2, h3': { textWrap: 'balance' },
        // Los títulos que reciben el foco al cambiar de página o de mes: con el teclado, el mismo
        // contorno de tinta que los botones, en lugar del azul del navegador. Con el ratón no se ve
        // (F16 de la maqueta de los últimos ajustes, decisión de Ivan del 18/12/2026).
        // A 2 px del texto: a 4 tapaba el saludo de «Mis vehículos» (UX1 de la sesión 28).
        ':is(h1, h2)[tabindex="-1"]:focus-visible': {
          outline: `2px solid ${(theme.vars || theme).palette.text.primary}`,
          outlineOffset: 2,
          borderRadius: 4,
        },
        // Los avisos que reciben el foco (el error al guardar), con el mismo contorno de tinta en lugar
        // del azul del navegador (UX23 de la auditoría de UX/UI de la sesión 28).
        '.MuiAlert-root:focus-visible': {
          outline: `2px solid ${(theme.vars || theme).palette.text.primary}`,
          outlineOffset: 2,
        },
        'p, dd, li': { textWrap: 'pretty' },
      }),
    },
    MuiButtonBase: {
      styleOverrides: {
        // Foco de teclado de tinta, que se ve sobre el papel, la tarjeta y el amarillo.
        root: ({ theme }) => ({
          '&.Mui-focusVisible': {
            outline: `2px solid ${(theme.vars || theme).palette.text.primary}`,
            outlineOffset: 2,
          },
          // Dos toques seguidos no agrandan la página, y en el iPhone mantener presionado un botón o una
          // tarjeta no abre la vista previa del enlace (revisión de las skills de la sesión 27).
          touchAction: 'manipulation',
          WebkitTouchCallout: 'none',
        }),
      },
    },
    MuiButton: {
      // Sin el destello de foco: aclaraba el botón y bajaba el contraste; el contorno ya marca el foco.
      defaultProps: { disableElevation: true, disableFocusRipple: true },
      styleOverrides: {
        root: ({ theme }) => ({
          minHeight: 44,
          paddingInline: 18,
          borderRadius: 8,
          variants: [
            // El amarillo no se lee como texto ni como borde: los botones de texto y de contorno
            // del color principal usan la tinta.
            {
              props: { color: 'primary', variant: 'text' },
              style: { color: (theme.vars || theme).palette.text.primary },
            },
            {
              props: { color: 'primary', variant: 'outlined' },
              style: { color: (theme.vars || theme).palette.text.primary },
            },
            // Solo con mouse: en el celular, el navegador deja el «mouse encima» pegado al último
            // botón que se tocó, y se quedaba sombreado (maqueta 8 de la sesión 27).
            {
              props: { color: 'primary' },
              style: {
                '@media (hover: hover)': {
                  '&:not(.MuiButton-contained):hover': {
                    backgroundColor: theme.alpha((theme.vars || theme).palette.text.primary, 0.06),
                  },
                },
              },
            },
            // El borde del contorno lleva el mismo color del texto, también al pasar el mouse.
            {
              props: { variant: 'outlined' },
              style: { borderWidth: 1, borderColor: 'currentColor', '&:hover': { borderColor: 'currentColor' } },
            },
            // El de tinta lleva el borde en gris, para que no resalte más que la placa ni que el botón
            // amarillo (opción B de la maqueta de los bordes, decisión de Ivan, sesión 36). Desactivado,
            // sigue el color apagado de su texto.
            {
              props: { color: 'primary', variant: 'outlined' },
              style: {
                '&:not(.Mui-disabled), &:not(.Mui-disabled):hover': {
                  borderColor: (theme.vars || theme).palette.text.secondary,
                },
              },
            },
          ],
        }),
        // Los pequeños, de 44 px en pantallas táctiles, para tocarlos sin errar; con mouse siguen compactos
        // (revisión de las skills de la sesión 27).
        sizeSmall: { minHeight: 36, paddingInline: 12, '@media (pointer: coarse)': { minHeight: 44 } },
      },
    },
    MuiIconButton: {
      defaultProps: { disableFocusRipple: true },
    },
    MuiAlert: {
      styleOverrides: {
        // En el celular, el botón de un aviso va debajo del mensaje, alineado con el texto: a su lado,
        // el mensaje quedaba en cuatro líneas angostas (UX20 de la sesión 28). Va en el tema para que
        // lo cumplan todos los avisos, también el de la página de ingreso (R3 de la sesión 29).
        root: ({ theme }) => ({
          [theme.breakpoints.down('sm')]: {
            flexWrap: 'wrap',
            '& .MuiAlert-message': { flex: '1 1 0%', minWidth: 0 },
            // 34 px: el ancho del ícono (22) y su margen (12).
            '& .MuiAlert-action': { flexBasis: '100%', marginLeft: 34, paddingLeft: 0, paddingTop: 0 },
          },
        }),
      },
    },
    // En modo oscuro, Material UI aclaraba el diálogo con su capa de elevación y quedaba de un gris que
    // no es de la paleta: va con la superficie de las tarjetas y su borde (revisión de la sesión 27).
    MuiDialog: {
      styleOverrides: {
        paper: ({ theme }) => ({
          backgroundImage: 'none',
          border: `1px solid ${(theme.vars || theme).palette.divider}`,
        }),
      },
    },
    // La tarjeta recorta lo que sale de su borde: el foco del enlace va por dentro para verse entero.
    MuiCardActionArea: {
      styleOverrides: {
        root: { '&.Mui-focusVisible': { outlineOffset: -3 } },
      },
    },
    MuiCard: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: ({ theme }) => ({
          border: `1px solid ${(theme.vars || theme).palette.divider}`,
          boxShadow: '0 1px 2px rgba(20, 24, 31, 0.06)',
          ...theme.applyStyles('dark', { boxShadow: 'none' }),
        }),
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { fontWeight: 600, borderRadius: 999 },
      },
    },
    // La marca de las casillas y opciones elegidas va en tinta: el amarillo no llega a 3:1.
    MuiCheckbox: {
      styleOverrides: {
        root: ({ theme }) => ({ '&.Mui-checked': { color: (theme.vars || theme).palette.text.primary } }),
      },
    },
    MuiRadio: {
      styleOverrides: {
        root: ({ theme }) => ({ '&.Mui-checked': { color: (theme.vars || theme).palette.text.primary } }),
      },
    },
    // Las etiquetas de las casillas y los títulos de grupo, como «Tipo», comparten tamaño y peso.
    // Con foco no cambian a amarillo; con error van en rojo. Van a 16 px, como lo escrito adentro, y las
    // distingue la negrita: a 14 px quedaban más pequeñas que el valor (sesión 27).
    MuiFormLabel: {
      styleOverrides: {
        root: ({ theme }) => ({
          ...theme.typography.body1,
          fontWeight: 600,
          color: (theme.vars || theme).palette.text.primary,
          '&.Mui-focused': { color: (theme.vars || theme).palette.text.primary },
          '&.Mui-error': { color: (theme.vars || theme).palette.error.main },
        }),
      },
    },
    // La etiqueta va fija encima de la casilla en todos los formularios (decisión de Ivan del
    // 27/11/2026): así no se cruza con el borde ni puede quedar encima de los datos, por ejemplo
    // cuando el navegador los autocompleta. No pasar `shrink` en un campo: abriría el borde.
    MuiInputLabel: {
      defaultProps: { shrink: true },
      styleOverrides: {
        root: {
          position: 'relative',
          transform: 'none',
          maxWidth: '100%',
          whiteSpace: 'normal',
          marginBottom: 6,
        },
      },
    },
    // El título de los diálogos: con el h6 de Material UI medía 15 px, menos que el texto de abajo
    // (16 px). A 18 px se distingue sin competir con el título de la página (sesión 27).
    MuiDialogTitle: {
      styleOverrides: {
        root: { fontSize: '1.125rem', lineHeight: '1.5rem', fontWeight: 700 },
      },
    },
    // El texto de ayuda va al ras de la casilla, como la etiqueta de arriba: con la sangría de
    // Material UI quedaba corrido 14 px. Va a 14 px, como los demás textos secundarios: a 12 px, la
    // ayuda y los errores costaban en el celular (revisión visual de la sesión 27).
    MuiFormHelperText: {
      styleOverrides: {
        root: { marginLeft: 0, marginRight: 0, fontSize: '0.875rem', lineHeight: '1.25rem' },
      },
    },
    MuiOutlinedInput: {
      // Sin el hueco en el borde que dejaba espacio a la etiqueta flotante.
      defaultProps: { notched: false },
      styleOverrides: {
        // Con foco, el borde pasa a tinta de 2 px y suma un anillo suave (sesión 17). El contorno
        // transparente solo aparece en el modo de alto contraste de Windows, que quita las sombras.
        root: ({ theme }) => ({
          borderRadius: 12,
          '&.Mui-focused': {
            outline: '2px solid transparent',
            outlineOffset: 2,
            boxShadow: `0 0 0 4px ${theme.alpha((theme.vars || theme).palette.text.primary, 0.14)}`,
          },
          '&.Mui-focused:not(.Mui-error) .MuiOutlinedInput-notchedOutline': {
            borderWidth: 2,
            borderColor: (theme.vars || theme).palette.text.primary,
          },
          '&.Mui-error .MuiOutlinedInput-notchedOutline': { borderWidth: 2 },
          // Con error, el borde sigue rojo y el foco lo marca un contorno de tinta por fuera; sin él,
          // solo quedaba el anillo suave y casi no se notaba (decisión de Ivan del 30/11/2026). El
          // anillo suave se quita: con los otros dos se veían tres líneas (sesión 27).
          '&.Mui-focused.Mui-error': { outlineColor: (theme.vars || theme).palette.text.primary, boxShadow: 'none' },
        }),
        // El borde en reposo. Al pasar el mouse, Material UI lo oscurece a tinta.
        notchedOutline: ({ theme }) => ({
          borderColor: (theme.vars || theme).palette.inputBorder,
        }),
      },
    },
  },
})
