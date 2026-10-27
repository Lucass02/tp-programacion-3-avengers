## Estructura del estado por fase

### Fase TOURNAMENT_FINAL

- READY:
    variant:"TOURNAMENT_FINAL", status:"READY", phase:"TOURNAMENT_FINAL",
    phaseLabel:"Final del Torneo", normalTurn:0, turnState:"AWAITING_START",
    doom:null, opponentAlignmentCode:null, revealEventSequence:null,
    completion:null.
    En READY la respuesta incluye además bloques player/opponent con
    heroes:[] y campos vacíos; el backend los ignora (arma emptyTeam).

- ACTIVE:
    variant:"TOURNAMENT_FINAL", status:"ACTIVE", phase:"TOURNAMENT_FINAL",
    turnState:"AWAITING_PLAYER_ACTION", completion:null.
    /actions devuelve N acciones. Muchas por habilidad (una por target
    publicado). Targets: HERO/OPPONENT o TEAM/OPPONENT o TEAM/PLAYER.
    /teams devuelve ambos equipos con heroes[].status ACTIVE/INACTIVE,
    condition:"AVAILABLE", synergyCode, teamActionsRemaining,
    leaderAbilityUsesRemaining, strategyChangesRemaining.

- COMPLETED:
    variant:"COMPLETED", status:"COMPLETED", phase:"COMPLETED",
    phaseLabel:"Completada", turnState:"COMPLETED",
    completion:{ outcomeCode:"VICTORY"|"DEFEAT", endingCode:"NORMAL_VICTORY"|...,
                 terminalReasonCode:"FINAL_RESPONSE_SUCCEEDED"|...,
                 endingEventSequences:[N] }.

### Fase DOOMSDAY

Se alcanza cuando el jugador gana la TOURNAMENT_FINAL. Doom se revela como
Silver Surfer disfrazado. Aparece un tercer actor (Doctor Doom) contra el que
también se puede pelear.

- variant:"DOOMSDAY", status:"ACTIVE", phase:"DOOMSDAY",
  phaseLabel:"Día del Juicio", turnState:"AWAITING_PLAYER_ACTION",
  completion:null.
  doomsday trae los campos nuevos:
    doom:{ narrativeCharacterId:"doctor-doom",
           maximumEnergy:750,
           currentEnergy:750 (baja con el daño),
           threatLevelCode:"LOW"|"MEDIUM"|"HIGH"|"CRITICAL"|"DEFEATED" }
    opponentAlignmentCode:"ALLIED_WITH_DOOM"  (el rival ahora pelea del lado de Doom)
    revealEventSequence:49                     (el sequence del DOOM_REVEALED)

- /actions durante DOOMSDAY:
    Mismos actionCodes que TOURNAMENT_FINAL, más opciones de atacar a Doom:
      targetType:"ANTAGONIST", targetId:"doctor-doom", sideCode:"DOOM".
    Cada habilidad puede tener ahora dos o más targets: uno del OPPONENT y
    otro del DOOM. Siguen siendo actions distintas (uno por target).
    TEAM_ACTION también puede apuntar a doctor-doom.
    SWAP sigue ofreciendo rotaciones entre héroes del player team.

- /teams durante DOOMSDAY:
    Estructura igual que TOURNAMENT_FINAL, más un bloque doom al mismo nivel
    que player/opponent.
    Novedades en heroes[]:
      condition puede ser "KNOCKED_OUT" (además de "AVAILABLE").
      returnAtTurn puede ser > 0 cuando el héroe está KO'd.
      vacantActiveHeroIds se llena con los heroId que quedaron KO en el equipo.
    Nota: esto ya lo soporta el modelo actual del backend (condition es string,
    returnAtTurn es number, vacantActiveHeroIds es string[]).

- /events durante DOOMSDAY:
    Los eventos son CUMULATIVOS: la respuesta incluye los eventos de
    TOURNAMENT_FINAL seguidos de los de DOOMSDAY. El FE debe filtrar por
    `phase` si quiere mostrar solo la fase actual.
    Nuevos eventCodes narrativos observados:
      SURFER_ENOUGH         → Silver Surfer dice "Basta" (cierra el torneo).
      DOOM_REVEALED         → se revela que el Surfer era Doom. values:
                              actorIdentityId, previousIdentityId,
                              revealedIdentityId.
      DOOM_EXPLANATION      → diálogo explicativo (solo narrativa).
      PLAYER_REJECTION      → el player team rechaza a Doom. values:
                              actorHeroId, targetSideCode, speakerTeamId.
      OPPONENT_ALLIANCE     → el rival se alía con Doom. values:
                              actorHeroId, speakerTeamId,
                              alignmentCode:"ALLIED_WITH_DOOM".
      DOOMSDAY_BEGINS       → arranca la fase. values: nextNormalTurn:5.
    Durante el combate aparecen también:
      DOOM_ALONE            → cae el último aliado de Doom.
      DOOM_THREAT           → cambia el threatLevelCode. values: energy.
      DOOM_INTERVENTION     → ataque especial de Doom contra el player team.
    values puede traer "actorSideCode" en lugar de "actorHeroId" cuando el
    actor es un TEAM_ACTION (no un héroe específico).
    values puede traer "actorIdentityId" (en lugar de "actorHeroId") en
    eventos del Doom o de identidades (revelación, ataques de Doom, etc.).

### Fase FINAL_ATTACK

Se alcanza cuando TODOS los héroes del rival están KO'd. Solo queda Doom como
objetivo. Es una sub-fase de DOOMSDAY: `variant` sigue siendo "DOOMSDAY".

- variant:"DOOMSDAY" (¡NO cambia!), status:"ACTIVE", phase:"FINAL_ATTACK",
  phaseLabel:"Ataque Final", turnState:"AWAITING_PLAYER_ACTION",
  completion:null.
  doom sigue presente con su energy y threatLevelCode actualizado
  (típicamente CRITICAL o DEFEATED al final).
  opponentAlignmentCode y revealEventSequence siguen presentes con sus
  valores originales.

- /actions durante FINAL_ATTACK:
    Todos los targets son del tipo ANTAGONIST / DOOM. No hay HERO/OPPONENT
    (no quedan rivales activos).
    No aparecen TEAM_ACTION (no hay blancos legales del rival), aunque sí
    LEADER_ABILITY y SUPPORT_SPECIAL contra el player team.
    Sí aparecen BASIC_ATTACK / OFFENSIVE_SPECIAL / SUPPORT_SPECIAL /
    CHANGE_STRATEGY / SWAP contra Doom.

- /teams durante FINAL_ATTACK:
    Todos los héroes del rival tienen status:"INACTIVE" y
    condition:"KNOCKED_OUT", currentEnergy:0, returnAtTurn > 0.
    vacantActiveHeroIds queda llena con los KO'd que no fueron reemplazados.
    doom.currentEnergy refleja el daño acumulado (ej. 161) y
    doom.threatLevelCode cambia a "CRITICAL" o "DEFEATED" según la energía.
    El player team sigue normal (ACTIVE/INACTIVE, condition:"AVAILABLE").

- /events durante FINAL_ATTACK:
    Nuevo eventCode:
      FINAL_ATTACK → "¡Comienza el último ajuste de cuentas: Doctor Doom
                     lanza el ataque final!". values: actorIdentityId.
    Los eventos anteriores (DOOMSDAY, TOURNAMENT_FINAL) siguen incluidos
    porque la respuesta es acumulativa.