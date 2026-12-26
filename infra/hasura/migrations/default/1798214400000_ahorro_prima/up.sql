-- Ahorro automático para la prima del conductor (sesión 32).
--
-- Al registrar el ingreso de un taxi, core-service guarda también, en la misma
-- operación, el gasto de $5.000 del ahorro. Esta migración solo agrega lo que
-- necesita para eso: no crea gastos para los ingresos que ya existen.

-- La categoría del ahorro de cada cuenta. Se reconoce por esta marca y no por su
-- nombre, porque las categorías se pueden renombrar.
alter table categorias_gasto add column es_ahorro_prima boolean not null default false;

-- Una sola por cuenta.
create unique index categorias_gasto_ahorro_prima_key
  on categorias_gasto (usuario_id) where es_ahorro_prima;

update categorias_gasto set es_ahorro_prima = true
where lower(nombre) = 'ahorro prima conductor';

-- El ingreso que creó el gasto; vacío en los gastos registrados a mano. Cada
-- ingreso tiene como máximo un ahorro, y al eliminar el ingreso se elimina.
alter table gastos add column ingreso_id integer
  constraint gastos_ingreso_id_key unique
  constraint gastos_ingreso_id_fkey references ingresos (id) on delete cascade;
