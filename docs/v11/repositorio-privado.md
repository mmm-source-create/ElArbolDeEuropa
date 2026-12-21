# ¿Conviene hacer privado el repositorio?

Valoración del 21 de diciembre de 2026 para Manuel. Es una recomendación: la visibilidad no se ha cambiado.

## Recomendación

**Por ahora, mantenerlo público.** Pasarlo a privado tal como está hoy rompería o encarecería tres cosas de las que depende la entrega diaria, y lo que se ganaría (que nadie pueda copiar el código ni los datos de golpe) se puede conseguir en buena parte de otra forma. Si la razón para cerrarlo es de peso (un acuerdo con terceros, un competidor copiando), se puede hacer con el plan Pro y recortando la CI, siguiendo los pasos del final.

## Qué cambiaría

| | Público (hoy) | Privado con GitHub Free | Privado con GitHub Pro (unos 4 $/mes) |
| --- | --- | --- | --- |
| Minutos de Actions | Ilimitados y gratis | 2.000 al mes | 3.000 al mes |
| Uso real (21 nov–21 dic) | ≈ 6.000 min: 375 validaciones (≈ 5.600 min), 145 despliegues, 78 IndexNow, 29 versiones | Se agotaría en unos 10 días; el resto, de pago o sin CI | Se agotaría en unos 15 días; ≈ 3.000 min de pago al mes |
| Protección de `main` (check «Tests y build» obligatorio) | Sí | **No se aplica** en repos privados de Free | Sí |
| Escaneo de código y protección de secretos al subir | Gratis | Requiere GitHub Advanced Security | Requiere GitHub Advanced Security |
| Despliegue en Cloudflare, Dependabot, Claude, Codex | Funcionan | Funcionan | Funcionan |

Los minutos se miden con la duración de cada ejecución; con trabajos en paralelo, GitHub factura algo más. Los precios por minuto bajaron en enero de 2026 y siguen cambiando, así que el coste exacto habría que mirarlo en la página de facturación de la cuenta.

## Qué se gana cerrándolo

- Nadie puede clonar de una vez el código, los datos (personas, gobiernos, fuentes revisadas), las biografías ni los retratos procesados. Hoy cualquiera puede, aunque el README y `COPYRIGHT.md` digan «todos los derechos reservados».
- Coherencia con la decisión de no publicar la exportación para Moving Polygons en una URL: los mismos datos están hoy en el repositorio.

Lo que **no** cambia: la web sigue pública y cada ficha lleva su contenido en el HTML, así que el contenido se puede seguir copiando página a página. Cerrar el repositorio protege el conjunto y el código, no los textos sueltos.

## Si se decide cerrarlo

1. Contratar GitHub Pro en la cuenta personal, para que la regla de `main` siga obligando a pasar «Tests y build».
2. Recortar la CI, que ya corre solo en PR y en `main`: saltar la validación completa en PR que solo cambian documentación, no repetirla en `main` tras fusionar una PR ya validada y espaciar IndexNow. Objetivo: por debajo de 3.000 min al mes.
3. Comprobar después del cambio: un despliegue a Cloudflare desde `main`, la creación automática de versión y que el GitHub App de Claude y Codex siguen teniendo acceso.
4. Revisar enlaces externos al repositorio (por ejemplo, desde Gnonai) para que no lleven a una página 404; la web no enlaza al repositorio.
