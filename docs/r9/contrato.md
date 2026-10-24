# Contrato de la pantalla de la Batalla Final (R9) — versión 3

## Endpoints del backend (prefijo /gameCore)

- GET /final-stage → devuelve la pantalla completa (FinalBattleScreenModel).
- POST /final-stage/play → recibe PlayFinalStageDto y devuelve la pantalla ya refrescada, con la misma forma que el GET.

Las rutas vecinas final-stage/events (R10), final-stage/status (R11) y final-stage/preparation (R8) ya están ocupadas por otras features.

Tipos: backend/avengers-back/src/final-battle/final-battle/model/final-battle-screen.model.ts
DTO: backend/avengers-back/src/final-battle/final-battle/dto/play-final-stage.dto.ts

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
8. Idempotencia: POST /play NO es idempotente. Cada CHOOSE_ACTION consume una
acción del turno. El Frontend debe deshabilitar Ejecutar mientras espera
(`submitting` en F1) para no reenviar un actionId vencido.
9. **variant vs phase**: `variant` describe la FORMA de la respuesta (qué
campos vienen). `phase` describe la fase NARRATIVA actual. En FINAL_ATTACK
`variant` sigue siendo "DOOMSDAY" y solo cambia `phase`. El Frontend debe chequear 
`variant` para saber si el bloque doom y los campos de alineación están
presentes, y `phase` para mostrar la fase al usuario.

## Cómo usar POST /final-stage/play (para Frontend)

Body (PlayFinalStageDto):

  { "type": "START" }                                                    // en READY
  { "type": "CHOOSE_ACTION", "actionId": "<opaco de GET /final-stage>" } // en ACTIVE
  { "type": "ABANDON" }                                                  // en ACTIVE

- El `actionId` se toma EXACTO de `FinalBattleScreenModel.actions[].options[].actionId`.
  El backend lo reenvía al Game API tal cual; no lo valida, no lo interpreta.
- Solo se requiere `actionId` cuando `type = CHOOSE_ACTION`.
- La respuesta es la MISMA FinalBattleScreenModel del GET, ya refrescada.
  El FE puede reemplazar su estado directamente con esa respuesta, sin volver
  a llamar al GET.
- Ante 409 (INVALID_FINAL_LIFECYCLE): mostrar mensaje y refrescar con el mismo
  método (la respuesta ya viene actualizada); el botón correcto para el nuevo
  estado queda disponible.
- Ante 422 (INVALID_FINAL_ACTION): mostrar mensaje, limpiar selección
  Hero → Acción → Target y quedarse con la pantalla refrescada.

  


## Preguntas abiertas (v2)

- [x] Qué devuelven teams y actions antes de START → 409 FINAL_STAGE_NOT_ACTIVE.
- [x] Qué devuelven events y actions antes de START → events 200 vacío; actions 409.
- [x] Cómo se ven las fases DOOMSDAY y FINAL_ATTACK en estado, teams,
      acciones y eventos → ver sección "Estructura del estado por fase".
- [x] Cómo sabe la pantalla si puede ofrecer ABANDON → leer
      `status === 'ACTIVE'` del screen. En READY, COMPLETED y cualquier otro
      estado devuelve 409 INVALID_FINAL_LIFECYCLE.
- [ ] Qué hace ABANDON en COMPLETED → observado 409 INVALID_LIFECYCLE. El Frontend
      simplemente no debe ofrecer el botón cuando `status !== 'ACTIVE'`.
- [x] Si el inventario refleja consumo de ítems durante la Final. Pendiente
      comparar inventory antes y después de usar un POWER_UP. → sí. Se sincroniza después de cada play; un ítem agotado queda con quantity: 0 y no desaparece de la lista (confirmado jugando, B6).

## Historial

- v1: primera versión.
- v2 (B5):
    - Agregados: Fases observadas (B4, ** ver documentacion_fases.md **), reglas de uso del POST /play, sección de errores mapeados por código, aclaración de idempotencia.
    - Cierre parcial de preguntas abiertas: comportamiento de /actions, /teams
      y /events antes de START y en COMPLETED.
    - Confirmados códigos de error del Game API: FINAL_STAGE_NOT_ACTIVE (409)
      e INVALID_LIFECYCLE (409). Pendiente confirmar INVALID_FINAL_ACTION (422).
    - Eliminado PlayFinalStageRequestModel (dead code).
    - Fase DOOMSDAY documentada: variant, phase, phaseLabel, bloque doom,
      opponentAlignmentCode, revealEventSequence.
    - Fase FINAL_ATTACK documentada: variant sigue siendo "DOOMSDAY"; solo
      cambia phase. Todos los targets son ANTAGONIST/DOOM.
    - Agregada sección "Estructura del estado por fase" con los tres casos
      (TOURNAMENT_FINAL, DOOMSDAY, FINAL_ATTACK) y sus sub-estados.
    - Documentados eventCodes nuevos: SURFER_ENOUGH, DOOM_REVEALED,
      DOOM_EXPLANATION, PLAYER_REJECTION, OPPONENT_ALLIANCE, DOOMSDAY_BEGINS,
      DOOM_ALONE, DOOM_THREAT, DOOM_INTERVENTION, FINAL_ATTACK.
    - Aclarado que events es ACUMULATIVO: incluye todas las fases anteriores.
    - Aclarado que condition puede ser "KNOCKED_OUT" y que returnAtTurn > 0
      indica turno de retorno del héroe KO'd.
    - Aclarado que vacantActiveHeroIds se llena cuando hay héroes KO'd.
    - Aclarado que TEAM_ACTION y ataques del player pueden targetear a Doom.
    - Agregada regla 9 al contrato sobre variant vs phase.
    - Actualizado targetType: HERO | TEAM | ANTAGONIST (ya existía ANTAGONIST
      en el modelo, ahora confirmado observacionalmente).
    - Actualizado sideCode: PLAYER | OPPONENT | DOOM (DOOM confirmado).
  - v3 (B6):
    - Inventario disponible en READY: antes salía vacío aunque hubiera ítems comprados.
    - FinalInventoryItemModel.targetScope ahora es FinalTargetScope | null: null si el ítem no está en el catálogo de power-ups (antes se forzaba 'TEAM').
    - Armado del inventario movido a FinalBattleService.toInventory().
    - Confirmado jugando: el inventario refleja el consumo; un ítem agotado queda con quantity: 0.