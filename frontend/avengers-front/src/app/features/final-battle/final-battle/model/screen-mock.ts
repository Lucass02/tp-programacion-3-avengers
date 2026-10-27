import { FinalBattleScreen } from './final-battle.model';

export const MOCK_SCREEN_ACTIVE: FinalBattleScreen =  /*
PANTALLA DEL BACKEND (lo que recibe Angular) — FINAL ACTIVE

ENDPOINT: POST /gameCore/final-stage/play con { "type": "START" }
(la misma forma que GET /gameCore/final-stage)

Estado: recién iniciada, turno 0, esperando la acción del jugador.

- Heroes: status ACTIVE = en combate, INACTIVE = reserva. isLeader marca al líder.
- actions viene agrupado: cada grupo es una habilidad o acción, y cada option es un target
  con su propio actionId (se envía tal cual en CHOOSE_ACTION).
- Acciones sin target (target: null): CHANGE_STRATEGY (un grupo por estrategia) y SWAP
  (un grupo por cada cambio posible). SWAP trae solo ids: los nombres están en player.heroes.
- POWER_UP: solo aparecen los ítems que la Game API publica como usables en este momento
  (acá solo power-boost-all; energy-minor aparece cuando algún Hero perdió Energía).
- events: acumulativo, con la narrativa de apertura.
*/


{
  "serverTime": "2026-10-24T23:53:24.917Z",
  "success": true,
  "responseMessage": {
    "messageCode": "0000",
    "message": "OK"
  },
  "data": {
    "attemptId": "6a307ed4-7534-4545-92af-05614de147c4",
    "variant": "TOURNAMENT_FINAL",
    "status": "ACTIVE",
    "phase": "TOURNAMENT_FINAL",
    "phaseLabel": "Final del Torneo",
    "normalTurn": 0,
    "turnState": "AWAITING_PLAYER_ACTION",
    "completion": null,
    "player": {
      "teamId": "jean-grey",
      "teamName": "Jean Grey Team",
      "leaderId": "jean-grey",
      "strategyCode": "BALANCED",
      "strategyLabel": "Equilibrada",
      "synergyCode": "EXCELLENT",
      "teamActionsRemaining": 3,
      "leaderAbilityUsesRemaining": 2,
      "strategyChangesRemaining": 3,
      "heroes": [
        {
          "heroId": "jean-grey",
          "name": "Jean Grey",
          "isLeader": true,
          "status": "ACTIVE",
          "condition": "AVAILABLE",
          "currentEnergy": 231,
          "maximumEnergy": 231,
          "currentAbilityPoints": 145,
          "maximumAbilityPoints": 145,
          "returnAtTurn": 0
        },
        {
          "heroId": "cyclops",
          "name": "Cyclops",
          "isLeader": false,
          "status": "ACTIVE",
          "condition": "AVAILABLE",
          "currentEnergy": 215,
          "maximumEnergy": 215,
          "currentAbilityPoints": 133,
          "maximumAbilityPoints": 133,
          "returnAtTurn": 0
        },
        {
          "heroId": "storm",
          "name": "Storm",
          "isLeader": false,
          "status": "ACTIVE",
          "condition": "AVAILABLE",
          "currentEnergy": 239,
          "maximumEnergy": 239,
          "currentAbilityPoints": 111,
          "maximumAbilityPoints": 111,
          "returnAtTurn": 0
        },
        {
          "heroId": "wolverine",
          "name": "Wolverine",
          "isLeader": false,
          "status": "INACTIVE",
          "condition": "AVAILABLE",
          "currentEnergy": 323,
          "maximumEnergy": 323,
          "currentAbilityPoints": 83,
          "maximumAbilityPoints": 83,
          "returnAtTurn": 0
        },
        {
          "heroId": "professor-x",
          "name": "Professor X",
          "isLeader": false,
          "status": "INACTIVE",
          "condition": "AVAILABLE",
          "currentEnergy": 193,
          "maximumEnergy": 193,
          "currentAbilityPoints": 131,
          "maximumAbilityPoints": 131,
          "returnAtTurn": 0
        },
        {
          "heroId": "iceman",
          "name": "Iceman",
          "isLeader": false,
          "status": "INACTIVE",
          "condition": "AVAILABLE",
          "currentEnergy": 241,
          "maximumEnergy": 241,
          "currentAbilityPoints": 135,
          "maximumAbilityPoints": 135,
          "returnAtTurn": 0
        }
      ],
      "vacantActiveHeroIds": []
    },
    "opponent": {
      "teamId": "generated-13",
      "teamName": "Ant-Man Team",
      "leaderId": "ant-man",
      "strategyCode": "BALANCED",
      "strategyLabel": "Equilibrada",
      "synergyCode": "MEDIUM",
      "teamActionsRemaining": 3,
      "leaderAbilityUsesRemaining": 2,
      "strategyChangesRemaining": 3,
      "heroes": [
        {
          "heroId": "ant-man",
          "name": "Ant-Man",
          "isLeader": true,
          "status": "ACTIVE",
          "condition": "AVAILABLE",
          "currentEnergy": 270,
          "maximumEnergy": 270,
          "currentAbilityPoints": 113,
          "maximumAbilityPoints": 113,
          "returnAtTurn": 0
        },
        {
          "heroId": "quicksilver",
          "name": "Quicksilver",
          "isLeader": false,
          "status": "ACTIVE",
          "condition": "AVAILABLE",
          "currentEnergy": 252,
          "maximumEnergy": 252,
          "currentAbilityPoints": 92,
          "maximumAbilityPoints": 92,
          "returnAtTurn": 0
        },
        {
          "heroId": "winter-soldier",
          "name": "Winter Soldier",
          "isLeader": false,
          "status": "INACTIVE",
          "condition": "AVAILABLE",
          "currentEnergy": 270,
          "maximumEnergy": 270,
          "currentAbilityPoints": 90,
          "maximumAbilityPoints": 90,
          "returnAtTurn": 0
        },
        {
          "heroId": "nova",
          "name": "Nova",
          "isLeader": false,
          "status": "ACTIVE",
          "condition": "AVAILABLE",
          "currentEnergy": 266,
          "maximumEnergy": 266,
          "currentAbilityPoints": 122,
          "maximumAbilityPoints": 122,
          "returnAtTurn": 0
        },
        {
          "heroId": "she-hulk",
          "name": "She-Hulk",
          "isLeader": false,
          "status": "INACTIVE",
          "condition": "AVAILABLE",
          "currentEnergy": 329,
          "maximumEnergy": 329,
          "currentAbilityPoints": 65,
          "maximumAbilityPoints": 65,
          "returnAtTurn": 0
        },
        {
          "heroId": "valkyrie",
          "name": "Valkyrie",
          "isLeader": false,
          "status": "INACTIVE",
          "condition": "AVAILABLE",
          "currentEnergy": 319,
          "maximumEnergy": 319,
          "currentAbilityPoints": 57,
          "maximumAbilityPoints": 57,
          "returnAtTurn": 0
        }
      ],
      "vacantActiveHeroIds": []
    },
    "doom": null,
    "opponentAlignmentCode": null,
    "revealEventSequence": null,
    "actions": [
      {
        "groupKey": "BASIC_ATTACK|jean-grey|basic-attack||||",
        "actionCode": "BASIC_ATTACK",
        "label": "Psychic Pulse",
        "description": "Jean Grey ataca con un pulso telequinético concentrado.",
        "actorHeroId": "jean-grey",
        "abilityId": "basic-attack",
        "itemId": null,
        "strategyCode": null,
        "outgoingHeroId": null,
        "incomingHeroId": null,
        "options": [
          {
            "actionId": "neGOMX6osYmI44W_8nL1AsOmwqXKyEorf5RRIKPh-Wo",
            "target": {
              "targetType": "HERO",
              "targetId": "ant-man",
              "sideCode": "OPPONENT"
            },
            "abilityPointCost": 0
          },
          {
            "actionId": "GVjWm5wP6EgILM_WpAEuWi12qg3reji3o3UwG6CYm24",
            "target": {
              "targetType": "HERO",
              "targetId": "quicksilver",
              "sideCode": "OPPONENT"
            },
            "abilityPointCost": 0
          },
          {
            "actionId": "hqp4Ys34akK9hgOS94uYngYSuZe7BYf82U2TB55HUGI",
            "target": {
              "targetType": "HERO",
              "targetId": "nova",
              "sideCode": "OPPONENT"
            },
            "abilityPointCost": 0
          }
        ]
      },
      {
        "groupKey": "OFFENSIVE_SPECIAL|jean-grey|offensive-special||||",
        "actionCode": "OFFENSIVE_SPECIAL",
        "label": "Phoenix Force",
        "description": "Jean Grey desata una oleada ardiente del poder Fénix.",
        "actorHeroId": "jean-grey",
        "abilityId": "offensive-special",
        "itemId": null,
        "strategyCode": null,
        "outgoingHeroId": null,
        "incomingHeroId": null,
        "options": [
          {
            "actionId": "Uu-8QCNBPLSuvvKaXZGiKg6QFZD_gxtv1zG6k2Zcdx8",
            "target": {
              "targetType": "TEAM",
              "targetId": "opponent",
              "sideCode": "OPPONENT"
            },
            "abilityPointCost": 35
          }
        ]
      },
      {
        "groupKey": "BASIC_ATTACK|cyclops|basic-attack||||",
        "actionCode": "BASIC_ATTACK",
        "label": "Optic Burst",
        "description": "Cyclops dispara un rayo óptico concentrado por la abertura.",
        "actorHeroId": "cyclops",
        "abilityId": "basic-attack",
        "itemId": null,
        "strategyCode": null,
        "outgoingHeroId": null,
        "incomingHeroId": null,
        "options": [
          {
            "actionId": "9sCvHTviPoAShoVHJFqRu1V-Kk1UcZeN0lWCrzSk8HA",
            "target": {
              "targetType": "HERO",
              "targetId": "ant-man",
              "sideCode": "OPPONENT"
            },
            "abilityPointCost": 0
          },
          {
            "actionId": "D4jb5tShOInp2d8yAsjTBDSL8BQ-7mf9w59_BQrQikI",
            "target": {
              "targetType": "HERO",
              "targetId": "quicksilver",
              "sideCode": "OPPONENT"
            },
            "abilityPointCost": 0
          },
          {
            "actionId": "7w5z88fFEMROKFxnyj66f2BG5g88fmWLKMThb4XWgI4",
            "target": {
              "targetType": "HERO",
              "targetId": "nova",
              "sideCode": "OPPONENT"
            },
            "abilityPointCost": 0
          }
        ]
      },
      {
        "groupKey": "OFFENSIVE_SPECIAL|cyclops|offensive-special||||",
        "actionCode": "OFFENSIVE_SPECIAL",
        "label": "Ruby Beam",
        "description": "Cyclops desata un rayo óptico sostenido sobre la formación rival.",
        "actorHeroId": "cyclops",
        "abilityId": "offensive-special",
        "itemId": null,
        "strategyCode": null,
        "outgoingHeroId": null,
        "incomingHeroId": null,
        "options": [
          {
            "actionId": "-mxjZhK9QDcMOW5yfDm6l3eIkjSi7Gw_3OjLFnTnRkQ",
            "target": {
              "targetType": "TEAM",
              "targetId": "opponent",
              "sideCode": "OPPONENT"
            },
            "abilityPointCost": 30
          }
        ]
      },
      {
        "groupKey": "BASIC_ATTACK|storm|basic-attack||||",
        "actionCode": "BASIC_ATTACK",
        "label": "Wind Cutter",
        "description": "Storm envía una ráfaga cortante por la abertura.",
        "actorHeroId": "storm",
        "abilityId": "basic-attack",
        "itemId": null,
        "strategyCode": null,
        "outgoingHeroId": null,
        "incomingHeroId": null,
        "options": [
          {
            "actionId": "aewV-F8wBmabPEIcSKlswuLacMxpm7O_mZnEF3O4hCM",
            "target": {
              "targetType": "HERO",
              "targetId": "ant-man",
              "sideCode": "OPPONENT"
            },
            "abilityPointCost": 0
          },
          {
            "actionId": "86vlEsAr3vmdLz7-RgQb6XwVpqDC72P0KbDHCugDU8M",
            "target": {
              "targetType": "HERO",
              "targetId": "quicksilver",
              "sideCode": "OPPONENT"
            },
            "abilityPointCost": 0
          },
          {
            "actionId": "Funx5ACM7SzzNcF1j10PWYJHSRjU2s9oOcJ39TD0Q6A",
            "target": {
              "targetType": "HERO",
              "targetId": "nova",
              "sideCode": "OPPONENT"
            },
            "abilityPointCost": 0
          }
        ]
      },
      {
        "groupKey": "OFFENSIVE_SPECIAL|storm|offensive-special||||",
        "actionCode": "OFFENSIVE_SPECIAL",
        "label": "Lightning Tempest",
        "description": "Storm desata rayos y viento sobre la formación rival.",
        "actorHeroId": "storm",
        "abilityId": "offensive-special",
        "itemId": null,
        "strategyCode": null,
        "outgoingHeroId": null,
        "incomingHeroId": null,
        "options": [
          {
            "actionId": "fK0ev1GsxaWbVJJ3-lbLRUd4MnTg2qDJycyxiNiSgJ4",
            "target": {
              "targetType": "TEAM",
              "targetId": "opponent",
              "sideCode": "OPPONENT"
            },
            "abilityPointCost": 35
          }
        ]
      },
      {
        "groupKey": "SUPPORT_SPECIAL|storm|support-special||||",
        "actionCode": "SUPPORT_SPECIAL",
        "label": "Eye of the Storm",
        "description": "Storm canaliza el control del clima para fortalecer los ataques del equipo.",
        "actorHeroId": "storm",
        "abilityId": "support-special",
        "itemId": null,
        "strategyCode": null,
        "outgoingHeroId": null,
        "incomingHeroId": null,
        "options": [
          {
            "actionId": "5HeF27RrfOUvFW84nF5NClwatIhSPYHhB8XNqaP6XPo",
            "target": {
              "targetType": "TEAM",
              "targetId": "player",
              "sideCode": "PLAYER"
            },
            "abilityPointCost": 25
          }
        ]
      },
      {
        "groupKey": "LEADER_ABILITY|jean-grey|leader-ability||||",
        "actionCode": "LEADER_ABILITY",
        "label": "Phoenix Guidance",
        "description": "Jean Grey lidera con empatía, percepción psíquica y una enorme contención.",
        "actorHeroId": "jean-grey",
        "abilityId": "leader-ability",
        "itemId": null,
        "strategyCode": null,
        "outgoingHeroId": null,
        "incomingHeroId": null,
        "options": [
          {
            "actionId": "PwHlT4finltSVXbDpJKxrhoj1iKafEGDJObsm0yfmDQ",
            "target": {
              "targetType": "TEAM",
              "targetId": "player",
              "sideCode": "PLAYER"
            },
            "abilityPointCost": 0
          }
        ]
      },
      {
        "groupKey": "TEAM_ACTION||||||",
        "actionCode": "TEAM_ACTION",
        "label": "Acción de equipo",
        "description": "El Equipo puede usar Acción de Equipo contra un objetivo legal.",
        "actorHeroId": null,
        "abilityId": null,
        "itemId": null,
        "strategyCode": null,
        "outgoingHeroId": null,
        "incomingHeroId": null,
        "options": [
          {
            "actionId": "eKhBZhcOmWhOlBEfK98eGHlFn1hTPDTQHmapKRBcUlU",
            "target": {
              "targetType": "HERO",
              "targetId": "ant-man",
              "sideCode": "OPPONENT"
            },
            "abilityPointCost": 0
          },
          {
            "actionId": "6ViVodFRLc3Rb-MGPGtlpzDtJLRtGI5rTTji7pBjPtU",
            "target": {
              "targetType": "HERO",
              "targetId": "quicksilver",
              "sideCode": "OPPONENT"
            },
            "abilityPointCost": 0
          },
          {
            "actionId": "pOpVCFLFsrnFQ1dRBmGncxc-gqF4lJt_OxgsNB1nP90",
            "target": {
              "targetType": "HERO",
              "targetId": "nova",
              "sideCode": "OPPONENT"
            },
            "abilityPointCost": 0
          }
        ]
      },
      {
        "groupKey": "CHANGE_STRATEGY||||AGGRESSIVE||",
        "actionCode": "CHANGE_STRATEGY",
        "label": "Cambiar estrategia",
        "description": "Cambia la Estrategia a Agresiva.",
        "actorHeroId": null,
        "abilityId": null,
        "itemId": null,
        "strategyCode": "AGGRESSIVE",
        "outgoingHeroId": null,
        "incomingHeroId": null,
        "options": [
          {
            "actionId": "x8T8Y8MKZMnwIZEqolrD-Ss6kggR8vBwqNGhxlwILTc",
            "target": null,
            "abilityPointCost": 0
          }
        ]
      },
      {
        "groupKey": "CHANGE_STRATEGY||||DEFENSIVE||",
        "actionCode": "CHANGE_STRATEGY",
        "label": "Cambiar estrategia",
        "description": "Cambia la Estrategia a Defensiva.",
        "actorHeroId": null,
        "abilityId": null,
        "itemId": null,
        "strategyCode": "DEFENSIVE",
        "outgoingHeroId": null,
        "incomingHeroId": null,
        "options": [
          {
            "actionId": "Ia3iH0TEcp2WAfy4VIAkWc1b6cP2Gxa20MsZIv1iKXw",
            "target": null,
            "abilityPointCost": 0
          }
        ]
      },
      {
        "groupKey": "CHANGE_STRATEGY||||PRAGMATIC||",
        "actionCode": "CHANGE_STRATEGY",
        "label": "Cambiar estrategia",
        "description": "Cambia la Estrategia a Pragmática.",
        "actorHeroId": null,
        "abilityId": null,
        "itemId": null,
        "strategyCode": "PRAGMATIC",
        "outgoingHeroId": null,
        "incomingHeroId": null,
        "options": [
          {
            "actionId": "8tOqF7Vsyc_nooI3xA9X-57uG0gpUw5YNJ4FvS7nwmY",
            "target": null,
            "abilityPointCost": 0
          }
        ]
      },
      {
        "groupKey": "SWAP|||||jean-grey|wolverine",
        "actionCode": "SWAP",
        "label": "Cambiar héroes",
        "description": "Cambia a Jean Grey por Wolverine.",
        "actorHeroId": null,
        "abilityId": null,
        "itemId": null,
        "strategyCode": null,
        "outgoingHeroId": "jean-grey",
        "incomingHeroId": "wolverine",
        "options": [
          {
            "actionId": "R1apuC_dNBh8GG9BMIjto3fNrtdqsaFm0fS5HW-iB-0",
            "target": null,
            "abilityPointCost": 0
          }
        ]
      },
      {
        "groupKey": "SWAP|||||cyclops|wolverine",
        "actionCode": "SWAP",
        "label": "Cambiar héroes",
        "description": "Cambia a Cyclops por Wolverine.",
        "actorHeroId": null,
        "abilityId": null,
        "itemId": null,
        "strategyCode": null,
        "outgoingHeroId": "cyclops",
        "incomingHeroId": "wolverine",
        "options": [
          {
            "actionId": "z7yw18GBvstLS8ymD4pi0LqQGL36N6jcxuwAtQ-4JxM",
            "target": null,
            "abilityPointCost": 0
          }
        ]
      },
      {
        "groupKey": "SWAP|||||storm|wolverine",
        "actionCode": "SWAP",
        "label": "Cambiar héroes",
        "description": "Cambia a Storm por Wolverine.",
        "actorHeroId": null,
        "abilityId": null,
        "itemId": null,
        "strategyCode": null,
        "outgoingHeroId": "storm",
        "incomingHeroId": "wolverine",
        "options": [
          {
            "actionId": "lFCv8IHi6P7IAdw6VqgDKusEmlcmW4hGnOOCAIFiMb8",
            "target": null,
            "abilityPointCost": 0
          }
        ]
      },
      {
        "groupKey": "SWAP|||||jean-grey|professor-x",
        "actionCode": "SWAP",
        "label": "Cambiar héroes",
        "description": "Cambia a Jean Grey por Professor X.",
        "actorHeroId": null,
        "abilityId": null,
        "itemId": null,
        "strategyCode": null,
        "outgoingHeroId": "jean-grey",
        "incomingHeroId": "professor-x",
        "options": [
          {
            "actionId": "_z0ui4495HJdsUKI370FzXEXZ-_FahyhzmHfhp_Wkbk",
            "target": null,
            "abilityPointCost": 0
          }
        ]
      },
      {
        "groupKey": "SWAP|||||cyclops|professor-x",
        "actionCode": "SWAP",
        "label": "Cambiar héroes",
        "description": "Cambia a Cyclops por Professor X.",
        "actorHeroId": null,
        "abilityId": null,
        "itemId": null,
        "strategyCode": null,
        "outgoingHeroId": "cyclops",
        "incomingHeroId": "professor-x",
        "options": [
          {
            "actionId": "NeORyeax-uR1e7CdOZ2wStAlG90NBHE6x4-c0oiOgKY",
            "target": null,
            "abilityPointCost": 0
          }
        ]
      },
      {
        "groupKey": "SWAP|||||storm|professor-x",
        "actionCode": "SWAP",
        "label": "Cambiar héroes",
        "description": "Cambia a Storm por Professor X.",
        "actorHeroId": null,
        "abilityId": null,
        "itemId": null,
        "strategyCode": null,
        "outgoingHeroId": "storm",
        "incomingHeroId": "professor-x",
        "options": [
          {
            "actionId": "7MCWs5eWDz1W2SWwMsDl-WH6FHwno_NPEDyARImXajs",
            "target": null,
            "abilityPointCost": 0
          }
        ]
      },
      {
        "groupKey": "SWAP|||||jean-grey|iceman",
        "actionCode": "SWAP",
        "label": "Cambiar héroes",
        "description": "Cambia a Jean Grey por Iceman.",
        "actorHeroId": null,
        "abilityId": null,
        "itemId": null,
        "strategyCode": null,
        "outgoingHeroId": "jean-grey",
        "incomingHeroId": "iceman",
        "options": [
          {
            "actionId": "sti_ZIKZis0IU_F3WrbV4wg61j9ga76aF52mpUwqZvE",
            "target": null,
            "abilityPointCost": 0
          }
        ]
      },
      {
        "groupKey": "SWAP|||||cyclops|iceman",
        "actionCode": "SWAP",
        "label": "Cambiar héroes",
        "description": "Cambia a Cyclops por Iceman.",
        "actorHeroId": null,
        "abilityId": null,
        "itemId": null,
        "strategyCode": null,
        "outgoingHeroId": "cyclops",
        "incomingHeroId": "iceman",
        "options": [
          {
            "actionId": "85zn9j8gXXz58UYCgFs8hpuRLqlTL2oyf3OxFAmEw4c",
            "target": null,
            "abilityPointCost": 0
          }
        ]
      },
      {
        "groupKey": "SWAP|||||storm|iceman",
        "actionCode": "SWAP",
        "label": "Cambiar héroes",
        "description": "Cambia a Storm por Iceman.",
        "actorHeroId": null,
        "abilityId": null,
        "itemId": null,
        "strategyCode": null,
        "outgoingHeroId": "storm",
        "incomingHeroId": "iceman",
        "options": [
          {
            "actionId": "V343ecf7DECMVIygSaHqJSWtxErFBk_gOccf6ikbnmU",
            "target": null,
            "abilityPointCost": 0
          }
        ]
      },
      {
        "groupKey": "POWER_UP|||power-boost-all|||",
        "actionCode": "POWER_UP",
        "label": "Usar refuerzo",
        "description": "El Equipo puede usar Usar Refuerzo contra un objetivo legal.",
        "actorHeroId": null,
        "abilityId": null,
        "itemId": "power-boost-all",
        "strategyCode": null,
        "outgoingHeroId": null,
        "incomingHeroId": null,
        "options": [
          {
            "actionId": "zYZan0hvQl2Ca2h4Y-8ZqNMLSjfgb19jRwnrK3fxtyY",
            "target": {
              "targetType": "TEAM",
              "targetId": "player",
              "sideCode": "PLAYER"
            },
            "abilityPointCost": 0
          }
        ]
      }
    ],
    "inventory": [
      {
        "itemId": "energy-minor",
        "name": "Recuperación menor de Energía",
        "description": "Recupera Energía de un Héroe vivo hasta el objetivo autoritativo; no revive.",
        "quantity": 2,
        "targetScope": "HERO",
        "legalUseContexts": [
          "PRE_FINAL",
          "FINAL_STAGE"
        ]
      },
      {
        "itemId": "power-boost-all",
        "name": "Impulso de Poder - Todos",
        "description": "Aplica una mejora temporal de estadística al Equipo.",
        "quantity": 2,
        "targetScope": "TEAM",
        "legalUseContexts": [
          "PRE_FINAL",
          "FINAL_STAGE"
        ]
      }
    ],
    "events": [
      {
        "sequence": 1,
        "turn": 0,
        "phase": "TOURNAMENT_FINAL",
        "eventCode": "TOURNAMENT_FINAL_STARTED",
        "messageCode": "finalStage.opening.silverSurfer",
        "actorName": null,
        "targetNames": [],
        "values": {
          "actorIdentityId": "silver-surfer",
          "playerTeamId": "jean-grey",
          "opponentTeamId": "generated-13"
        },
        "narrativeLines": [
          {
            "type": "DIALOGUE",
            "speakerId": "silver-surfer",
            "text": "Treinta y dos equipos respondieron al llamado. Solo quedan dos. Luchen con todo lo que tienen. El multiverso puede depender del equipo que permanezca en pie.",
            "lineSequence": 1
          }
        ]
      }
    ]
  }
} as any;
