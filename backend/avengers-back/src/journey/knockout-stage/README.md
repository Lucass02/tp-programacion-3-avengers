# R6 - Fase Eliminatoria (Knockout Stage)

## Descripción General
Esta feature muestra el cuadro de la fase eliminatoria del torneo (Octavos, Cuartos, Semifinales y Final). Permite visualizar los cruces, los equipos, los resultados y alternar entre la vista de "Bracket" (cuadro) y la vista detallada de "Encuentros" (Encounters) por cada ronda.

## Arquitectura
- **Backend:** Actúa como BFF (Backend for Frontend). Consume los datos de la Game API (`/teams/{teamId}/journeys/current/stages` y `/encounters`) y los enriquece cruzando los IDs de los equipos con sus nombres reales.
- **Frontend:** Componente de presentación puro. Consume un `ViewModel` desde el `KnockoutStageService` y maneja el estado local de la UI (qué vista está expandida).

## Interfaces Backend ↔ Frontend

El contrato de comunicación está definido en el frontend mediante la interfaz `KnockoutStageApi` (ver `model/knockout-stage-api.interface.ts`).

### Endpoint
`GET /journey/knockout-stage`

### Estructura de respuesta (`KnockoutStageApi`)

```typescript
interface KnockoutStageApi {
  attemptId: string;
  groupStage: GroupStageApi;
  knockout: KnockoutApi;
  finalists: FinalistsApi;
  encounters: EncountersApi;
  teamNames: Record<string, string>; // Diccionario para mapear ID -> Nombre del equipo
}