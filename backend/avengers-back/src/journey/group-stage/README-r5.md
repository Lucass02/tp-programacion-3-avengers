# R5 – Fase de Grupos: interfaz Frontend ↔ Backend

Documentación del contrato entre Angular y el Backend (NestJS) de la feature **R5 – Fase de Grupos**.
Responsable: Juan Manuel Ganem.

La feature muestra los grupos del Journey actual con sus posiciones y los encuentros de un grupo.
El Game API es la autoridad de los datos: ni el Frontend ni el Backend recalculan posiciones,
puntos, diferencias ni clasificación; solo componen y presentan lo que el Game API publica.

## Flujo

```
Angular (GroupStageComponent → GroupStageService)
   │  GET /gameCore/journey/group-stage[?groupId=C]
   ▼
NestJS (GroupStageController → GroupStageService → GameFeatureApiService)
   │  GET /game/teams/{teamId}/journeys/current/stages
   │  GET /game/teams/{teamId}/journeys/current/teams
   │  GET /game/teams/{teamId}/journeys/current/encounters?stageId=group-{x}
   ▼
Avengers Game API
```

El Frontend nunca llama al Game API. El `teamId` lo toma el Backend del contexto fijo (`TEAM_ID`),
por eso el Frontend no lo envía.

## Endpoint del Backend

| | |
|---|---|
| Método y ruta | `GET /gameCore/journey/group-stage` |
| URL local | `http://localhost:4102/gameCore/journey/group-stage` |
| Swagger | `http://localhost:4102/gameCore/api` (tag *Group Stage*) |

### Query params

| Param | Tipo | Obligatorio | Descripción |
|---|---|---|---|
| `groupId` | string, una letra mayúscula (`A`–`Z`) | No | Grupo cuyos encuentros se quieren ver. Se normaliza a mayúsculas. Si no se envía, se usa el grupo del equipo del jugador. |

Cualquier otro parámetro es rechazado por la validación del Backend.

### Envoltorio de la respuesta

Toda respuesta del Backend tiene esta forma; el Frontend usa `data`:

```json
{
  "serverTime": "2026-10-29T14:00:00.000Z",
  "success": true,
  "responseMessage": { "messageCode": "...", "message": "..." },
  "data": { }
}
```

### Modelo de `data` (`GroupStageModel`)

| Campo | Tipo | Descripción |
|---|---|---|
| `attemptId` | string | Id del intento (Journey) actual. |
| `playerTeamId` | string | Equipo del jugador (el `TEAM_ID` configurado). |
| `selectedGroupId` | string \| null | Grupo cuyos encuentros vienen en `encounters`. `null` si no hay grupos. |
| `groups` | `GroupSummary[]` | Todos los grupos con su tabla de posiciones. |
| `encounters` | `GroupEncounter[]` | Encuentros del grupo seleccionado. Vacío si no hay grupos. |

**`GroupSummary`**

| Campo | Tipo | Descripción |
|---|---|---|
| `groupId` | string | Letra del grupo. |
| `containsPlayerTeam` | boolean | `true` si el equipo del jugador está en este grupo. |
| `standings` | `GroupStanding[]` | Posiciones del grupo. |

**`GroupStanding`**

| Campo | Tipo | Descripción |
|---|---|---|
| `position` | number | Posición publicada por el Game API. |
| `teamId` | string | Id del equipo. |
| `teamName` | string | Nombre del equipo (si no se encuentra, se devuelve el `teamId`). |
| `isPlayerTeam` | boolean | `true` si es el equipo del jugador. |
| `played`, `wins`, `draws`, `losses` | number | Partidos jugados, ganados, empatados y perdidos. |
| `points` | number | Puntos. |
| `damageDealt`, `damageReceived`, `damageDifference` | number | Daño a favor, en contra y diferencia. |
| `qualified` | boolean | Si el equipo clasificó, según el Game API. |

**`GroupEncounter`**

| Campo | Tipo | Descripción |
|---|---|---|
| `encounterId` | string | Id del encuentro (referencia real, no se interpreta). |
| `status` | `'PLAYED'` \| `'PENDING'` | `PLAYED` si algún resultado tiene `resultCode`; si no, `PENDING`. |
| `teamA`, `teamB` | `EncounterTeam` | Los dos equipos del encuentro. |
| `winnerTeamId` | string \| null | Ganador publicado; `null` si no hay (pendiente o empate). |
| `resolutionCode` | string \| null | Código de resolución publicado por el Game API. |

**`EncounterTeam`**

| Campo | Tipo | Descripción |
|---|---|---|
| `teamId` | string | Id del equipo. |
| `teamName` | string | Nombre del equipo. |
| `isPlayerTeam` | boolean | `true` si es el equipo del jugador. |
| `resultCode` | `'WIN'` \| `'DRAW'` \| `'LOSS'` \| null | Resultado de ese equipo; `null` si el encuentro está pendiente. |
| `damageDealt` | number \| null | Daño que hizo ese equipo; `null` si no hay dato. |

### Ejemplo reducido

```json
{
  "attemptId": "attempt-1",
  "playerTeamId": "jean-grey",
  "selectedGroupId": "C",
  "groups": [
    {
      "groupId": "C",
      "containsPlayerTeam": true,
      "standings": [
        {
          "position": 1,
          "teamId": "jean-grey",
          "teamName": "Jean Grey",
          "isPlayerTeam": true,
          "played": 3,
          "wins": 3,
          "draws": 0,
          "losses": 0,
          "points": 9,
          "damageDealt": 2201,
          "damageReceived": 809,
          "damageDifference": 1392,
          "qualified": true
        }
      ]
    }
  ],
  "encounters": [
    {
      "encounterId": "encounter-49",
      "status": "PLAYED",
      "teamA": {
        "teamId": "jean-grey",
        "teamName": "Jean Grey",
        "isPlayerTeam": true,
        "resultCode": "WIN",
        "damageDealt": 700
      },
      "teamB": {
        "teamId": "generated-04",
        "teamName": "generated-04",
        "isPlayerTeam": false,
        "resultCode": "LOSS",
        "damageDealt": 300
      },
      "winnerTeamId": "jean-grey",
      "resolutionCode": null
    }
  ]
}
```

Los valores del ejemplo son ilustrativos; muestran la forma, no datos reales.

## Qué hace el Backend con los datos del Game API

- Pide en paralelo `stages` (grupos y posiciones) y `teams` (nombres de equipos).
- Reemplaza cada `teamId` por su nombre y marca con `isPlayerTeam` el equipo del jugador.
- Elige el grupo a mostrar: el pedido en `groupId`, o el que contiene al equipo del jugador, o el primero.
- Pide los encuentros de ese grupo con `stageId=group-{letra en minúscula}`.
- Deriva `status` (`PLAYED` / `PENDING`) y arma cada `EncounterTeam` a partir de `results` y `damageByTeam`.
- No calcula ni corrige posiciones, puntos, diferencias ni ganadores.

## Errores

| Situación | Resultado |
|---|---|
| `groupId` con formato inválido (no es una letra) | Error de validación del Backend. |
| `groupId` que no existe entre los grupos | Error `404 Not Found` (el Backend lanza `NotFoundException` con el mensaje `Group '{id}' was not found.`). |
| El Game API responde `404` o `409` (no hay Journey o no está disponible) | Error con `messageCode` `BFF_JOURNEY_UNAVAILABLE` y el mensaje *Group stage is not available right now.* |
| Cualquier otro fallo al consultar el Game API | Error con `messageCode` `BFF_JOURNEY_UNAVAILABLE` y el mensaje *Unable to load the group stage right now.* |

## Frontend

Archivos de la feature (`frontend/avengers-front/src/app/features/journey/group-stage/`):

| Archivo | Rol |
|---|---|
| `model/group-stage-api.interface.ts` | Tipos que reflejan el `data` del Backend (descripto arriba). |
| `model/group-stage-view-model.interface.ts` | ViewModel de la pantalla: extiende `PageState` con `data`, `refreshing` y `refreshError`. |
| `service/group-stage.service.ts` | Hace los pedidos al Backend y mantiene el estado de la pantalla. |
| `group-stage.component.*` | Presentación e interacción (HTML semántico y CSS propio). |

### Pedidos del servicio

| Método | Pedido | Cuándo |
|---|---|---|
| `initialize()` | `GET /journey/group-stage` (sin parámetros) | Al abrir la pantalla (`ngOnInit`). Muestra el grupo del equipo del jugador. |
| `selectGroup(groupId)` | `GET /journey/group-stage?groupId={letra}` | Al elegir otro grupo. Si es el grupo ya seleccionado, no hace nada. |

Cada pedido nuevo cancela el anterior que siga en curso.

### Estados de la pantalla

| `status` | Cuándo |
|---|---|
| `loading` | Mientras llega la carga inicial. |
| `data` | La respuesta trae al menos un grupo. |
| `empty` | La respuesta no trae grupos (el Journey todavía no generó la fase). |
| `error` | Falló la carga inicial; se muestran `error` y `errorCode` del Backend. |

Al cambiar de grupo se activa `refreshing` sin perder los datos que ya se ven. Si ese pedido falla,
se informa en `refreshError` y se conserva la última información mostrada.
