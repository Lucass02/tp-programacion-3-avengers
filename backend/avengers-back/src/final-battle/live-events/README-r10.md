# Contrato de Eventos en Vivo (R10)

## Endpoint del backend (prefijo /gameCore)

- GET /final-stage/events → devuelve el estado de la Final y su narrativa (LiveEventsModel).

Las rutas vecinas final-stage (R9), final-stage/status (R11) y final-stage/preparation (R8) son de otras features.

Tipos: backend/avengers-back/src/final-battle/live-events/model/live-events.model.ts
Copia en el front: frontend/avengers-front/src/app/features/final-battle/live-events/model/live-events-api.interface.ts

## Forma de la respuesta

- `status`: estado de la Final (READY, ACTIVE o COMPLETED).
- `outcomeCode`: resultado cuando la Final terminó; null mientras sigue.
- `phaseLabel`, `normalTurn`, `turnState`: fase, turno y a quién le toca.
- `events[]`: eventos publicados, en orden de `sequence`. Cada uno trae:
  - `sequence`, `turn`, `phase`, `eventCode`, `messageCode`.
  - `values`: datos del evento; todos opcionales, según el tipo (actor, target, daño, curación, AP, acción).
  - `lines[]`: la narrativa publicada (`type`, `speakerId`, `speakerName`, `text`, `lineSequence`).

## De dónde sale cada dato (Game API, bajo /teams/{teamId}/journeys/current)

Los tres pedidos se hacen en paralelo:

- Estado, fase, turno y resultado: GET final-stage?lang=
- Eventos y narrativa: GET final-stage/events?lang=
- Nombres de Heroes (speakerName, actorName, targetName): GET /heroes?lang=
  Si un id no está en el catálogo (ej. doctor-doom), se muestra el id.

`teamId` y `lang` salen del `.env` del backend (TEAM_ID y APP_LANG)..

## Reglas del contrato

1. El backend no genera ni modifica la narrativa: la muestra tal como la publica la Game API.
2. No calcula daño, AP ni resultados: los valores de `values` vienen de la Game API.
3. Los eventos son acumulativos: incluyen todas las fases anteriores de la Final.
4. Los campos que un evento no trae no se inventan: quedan ausentes.
5. `values` expone solo los campos que usa la pantalla (actor, target, daño, curación, AP y acción); el resto de lo que publica la Game API no se reenvía.

## Errores que puede recibir el Frontend

| messageCode | HTTP | Cuándo | Qué hace el FE |
|---|---|---|---|
| JOURNEY_REQUIRED | 409 | No hay Journey simulado | Aviso con link a /journey/simulate |
| FINAL_STAGE_UNAVAILABLE | 502 | Error general (el Game API no mandó código) | Estado de error |