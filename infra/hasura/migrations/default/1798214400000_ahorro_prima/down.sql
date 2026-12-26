-- Deshace el ahorro automático. Los ahorros ya creados se conservan como gastos
-- normales, sin el enlace con su ingreso.

alter table gastos drop column ingreso_id;
drop index categorias_gasto_ahorro_prima_key;
alter table categorias_gasto drop column es_ahorro_prima;
