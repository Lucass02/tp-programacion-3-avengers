# Contrato de la pantalla de la Batalla Final (R9) — versión 1

## Endpoints del backend (prefijo /gameCore)

- GET /final-stage → devuelve la pantalla completa (FinalBattleScreenModel).
- POST /final-stage/play → recibe PlayFinalStageRequestModel y devuelve la pantalla ya refrescada, con la misma forma que el GET.

Las rutas vecinas final-stage/events (R10), final-stage/status (R11) y final-stage/preparation (R8) ya están ocupadas por otras features.

Tipos: backend/avengers-back/src/final-battle/final-battle/model/final-battle-screen.model.ts

## De dónde sale cada dato (Game API, bajo /teams/{teamId}/journeys/current)

- Estado, fase, turno, completion y doom: GET final-stage?lang=
- Teams y Heroes: GET final-stage/teams
- Acciones legales: GET final-stage/actions?lang=
- Eventos y narrativa: GET final-stage/events?lang=
- Inventario: GET inventory
- Nombres y alcance de Power-Ups: GET /reference/power-ups?lang=
- Etiquetas de estrategia: GET /reference/strategies?lang=
- Nombres de Heroes: GET /heroes?lang=
- Nombres de equipos: GET current/teams
- Operación: POST final-stage/play?lang=

## Reglas del contrato

1. El backend no calcula damage, costos, KO, RNG, legalidad ni ganadores. Solo compone y traduce nombres.
2. El actionId es opaco: se envía exactamente como vino, sin construirlo ni reenviar target o costo.
3. Las acciones se agrupan por Hero y habilidad (o ítem, estrategia o cambio de formación). Cada opción del grupo es un target publicado con su propio actionId. groupKey es una clave de la interfaz, no del Game API.
4. doom, opponentAlignmentCode y revealEventSequence solo vienen en la variante DOOMSDAY (doom también puede venir en COMPLETED); en el resto son nulos.
5. play no devuelve el estado nuevo, solo un recibo. Después de cada operación el backend vuelve a leer todo y devuelve la pantalla completa.
6. Errores: sin Journey, acción vencida (INVALID_FINAL_ACTION, 422) y conflicto de ciclo de vida (INVALID_LIFECYCLE, 409). Los códigos propios los define B5.
7. Los campos nulos se muestran como ausentes, nunca como valores inventados.

## Preguntas abiertas (las responde la exploración de B4)

- Qué devuelven teams y actions antes de START.
- Qué hace ABANDON en READY y en COMPLETED, y cómo sabe la pantalla si puede ofrecerlo.
- Cómo se ven las fases Doomsday y FINAL_ATTACK en estado, teams, acciones y eventos.
- Si el inventario refleja el consumo de ítems durante la Final.
- Qué devuelven events y actions antes de START y después del estado terminal.

## Historial

- v1: primera versión.